<?php

namespace App\Services;

use App\Models\Store;
use App\Models\SubscriptionReminder;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;

/**
 * Scheduler work: H-2/H-1 reminders and automatic trial -> grace -> suspended
 * transitions. Store data is never deleted during grace or suspension.
 */
class SubscriptionLifecycleService
{
    public function __construct(protected SubscriptionNotificationService $notifications) {}

    /**
     * @return array{reminders: int, grace: int, suspended: int}
     */
    public function processDue(): array
    {
        StoreProvisioner::endTenancyIfInitialized();

        $reminders = $this->sendDueReminders();
        $transitions = $this->transitionOverdue();

        return [
            'reminders' => $reminders,
            'grace' => $transitions['grace'],
            'suspended' => $transitions['suspended'],
        ];
    }

    public function sendDueReminders(): int
    {
        $sent = 0;
        $now = now();

        Store::query()
            ->whereIn('subscription_status', [Store::SUBSCRIPTION_TRIAL, Store::SUBSCRIPTION_ACTIVE])
            ->orderBy('id')
            ->chunkById(100, function (Collection $stores) use ($now, &$sent): void {
                /** @var Store $store */
                foreach ($stores as $store) {
                    if ($this->sendReminderForStore($store, $now)) {
                        $sent++;
                    }
                }
            });

        return $sent;
    }

    /**
     * @return array{grace: int, suspended: int}
     */
    public function transitionOverdue(): array
    {
        $grace = 0;
        $suspended = 0;
        $now = now();

        Store::query()
            ->whereIn('subscription_status', [
                Store::SUBSCRIPTION_TRIAL,
                Store::SUBSCRIPTION_ACTIVE,
                Store::SUBSCRIPTION_GRACE,
            ])
            ->orderBy('id')
            ->chunkById(100, function (Collection $stores) use ($now, &$grace, &$suspended): void {
                /** @var Store $store */
                foreach ($stores as $store) {
                    $transition = $this->transitionStore($store->id, $now);

                    if ($transition === Store::SUBSCRIPTION_GRACE) {
                        $grace++;
                    } elseif ($transition === Store::SUBSCRIPTION_SUSPENDED) {
                        $suspended++;
                    }
                }
            });

        return ['grace' => $grace, 'suspended' => $suspended];
    }

    protected function sendReminderForStore(Store $store, CarbonInterface $now): bool
    {
        $isTrial = $store->subscription_status === Store::SUBSCRIPTION_TRIAL;
        $deadline = $isTrial ? $store->trial_ends_at : $store->subscription_ends_at;

        if ($deadline === null || ! $deadline->greaterThan($now)) {
            return false;
        }

        $secondsLeft = $deadline->getTimestamp() - $now->getTimestamp();

        if ($secondsLeft <= 86400) {
            $type = SubscriptionReminder::TYPE_H1;
        } elseif ($secondsLeft <= 172800) {
            $type = SubscriptionReminder::TYPE_H2;
        } else {
            return false;
        }

        $periodKey = $store->subscription_status.':'.$deadline->toIso8601String();

        $reminder = SubscriptionReminder::query()->firstOrCreate(
            [
                'store_id' => $store->id,
                'type' => $type,
                'period_key' => $periodKey,
            ],
            ['sent_at' => now()],
        );

        if (! $reminder->wasRecentlyCreated) {
            return false;
        }

        if (! $this->notifications->sendReminder($store, $type, $deadline, $isTrial)) {
            $reminder->delete();

            return false;
        }

        return true;
    }

    protected function transitionStore(int $storeId, CarbonInterface $now): ?string
    {
        $suspendedStore = null;

        /** @var string|null $transition */
        $transition = DB::transaction(function () use ($storeId, $now, &$suspendedStore): ?string {
            $store = Store::query()->lockForUpdate()->find($storeId);

            if ($store === null) {
                return null;
            }

            $next = $this->nextTransition($store, $now);

            if ($next === null) {
                return null;
            }

            $nextStatus = $next['status'];
            $nextGraceEnd = $next['grace_ends_at'];

            if ($nextStatus === $store->subscription_status) {
                if ($nextGraceEnd !== null && $store->grace_ends_at?->getTimestamp() !== $nextGraceEnd->getTimestamp()) {
                    $store->update(['grace_ends_at' => $nextGraceEnd]);
                }

                return null;
            }

            $updates = ['subscription_status' => $nextStatus];

            if ($nextGraceEnd !== null) {
                $updates['grace_ends_at'] = $nextGraceEnd;
            }

            $store->update($updates);

            if ($nextStatus === Store::SUBSCRIPTION_SUSPENDED) {
                $suspendedStore = $store;
            }

            return $nextStatus;
        });

        if ($suspendedStore !== null) {
            $this->notifications->sendSuspended($suspendedStore);
        }

        return $transition;
    }

    /**
     * @return array{status: string, grace_ends_at: CarbonInterface|null}|null
     */
    protected function nextTransition(Store $store, CarbonInterface $now): ?array
    {
        $graceDays = (int) config('billing.grace_days', 3);

        if ($store->subscription_status === Store::SUBSCRIPTION_TRIAL) {
            $deadline = $store->trial_ends_at;

            if ($deadline === null || $deadline->greaterThan($now)) {
                return null;
            }

            $graceEnd = $deadline->copy()->addDays($graceDays);

            return [
                'status' => $now->greaterThanOrEqualTo($graceEnd) ? Store::SUBSCRIPTION_SUSPENDED : Store::SUBSCRIPTION_GRACE,
                'grace_ends_at' => $graceEnd,
            ];
        }

        if ($store->subscription_status === Store::SUBSCRIPTION_ACTIVE) {
            $deadline = $store->subscription_ends_at;

            if ($deadline === null || $deadline->greaterThan($now)) {
                return null;
            }

            $graceEnd = $deadline->copy()->addDays($graceDays);

            return [
                'status' => $now->greaterThanOrEqualTo($graceEnd) ? Store::SUBSCRIPTION_SUSPENDED : Store::SUBSCRIPTION_GRACE,
                'grace_ends_at' => $graceEnd,
            ];
        }

        if ($store->subscription_status === Store::SUBSCRIPTION_GRACE) {
            $graceEnd = $store->grace_ends_at;

            if ($graceEnd === null) {
                $base = $store->subscription_ends_at ?? $store->trial_ends_at;

                if ($base === null) {
                    return [
                        'status' => Store::SUBSCRIPTION_SUSPENDED,
                        'grace_ends_at' => null,
                    ];
                }

                $graceEnd = $base->copy()->addDays($graceDays);
            }

            if ($now->greaterThanOrEqualTo($graceEnd)) {
                return [
                    'status' => Store::SUBSCRIPTION_SUSPENDED,
                    'grace_ends_at' => $graceEnd,
                ];
            }

            return [
                'status' => Store::SUBSCRIPTION_GRACE,
                'grace_ends_at' => $graceEnd,
            ];
        }

        return null;
    }
}
