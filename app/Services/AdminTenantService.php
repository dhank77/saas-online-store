<?php

namespace App\Services;

use App\Models\AdminAuditLog;
use App\Models\Store;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * Privileged tenant lifecycle operations. Every mutation is audited with the
 * acting admin, reason/note, and before/after subscription state.
 */
class AdminTenantService
{
    public function __construct(
        protected AdminAuditService $audit,
        protected StoreProvisioner $provisioner,
    ) {}

    public function suspend(Store $store, User $actor, string $reason): Store
    {
        StoreProvisioner::endTenancyIfInitialized();

        $updated = DB::transaction(function () use ($store, $actor, $reason): Store {
            $locked = Store::query()->lockForUpdate()->findOrFail($store->id);
            $previousStatus = $locked->subscription_status;
            $previousEndsAt = $locked->subscription_ends_at?->toIso8601String();

            $locked->forceFill([
                'subscription_status' => Store::SUBSCRIPTION_SUSPENDED,
                'suspended_manually_at' => now(),
            ])->save();

            $this->audit->record(
                actor: $actor,
                action: AdminAuditLog::ACTION_TENANT_SUSPENDED,
                store: $locked,
                metadata: [
                    'reason' => $reason,
                    'previous_status' => $previousStatus,
                    'previous_subscription_ends_at' => $previousEndsAt,
                ],
                description: 'Tenant disuspend manual: '.$reason,
            );

            return $locked->fresh() ?? $locked;
        });

        return $updated;
    }

    public function reactivate(Store $store, User $actor, ?string $note = null): Store
    {
        StoreProvisioner::endTenancyIfInitialized();

        return DB::transaction(function () use ($store, $actor, $note): Store {
            $locked = Store::query()->lockForUpdate()->findOrFail($store->id);
            $now = now();

            if ($locked->subscription_ends_at !== null && $locked->subscription_ends_at->greaterThan($now)) {
                $nextStatus = Store::SUBSCRIPTION_ACTIVE;
            } elseif ($locked->trial_ends_at !== null && $locked->trial_ends_at->greaterThan($now)) {
                $nextStatus = Store::SUBSCRIPTION_TRIAL;
            } else {
                throw ValidationException::withMessages([
                    'subscription' => 'Masa langganan sudah berakhir. Gunakan perpanjangan manual untuk mengaktifkan kembali tenant.',
                ]);
            }

            $previousStatus = $locked->subscription_status;
            $updates = [
                'subscription_status' => $nextStatus,
                'suspended_manually_at' => null,
            ];

            if ($nextStatus === Store::SUBSCRIPTION_ACTIVE) {
                $updates['grace_ends_at'] = null;
            }

            $locked->forceFill($updates)->save();

            $this->audit->record(
                actor: $actor,
                action: AdminAuditLog::ACTION_TENANT_REACTIVATED,
                store: $locked,
                metadata: [
                    'note' => $note,
                    'previous_status' => $previousStatus,
                    'new_status' => $nextStatus,
                ],
                description: 'Tenant diaktifkan kembali',
            );

            return $locked->fresh() ?? $locked;
        });
    }

    public function extend(Store $store, User $actor, int $days, ?string $note = null): Store
    {
        StoreProvisioner::endTenancyIfInitialized();

        return DB::transaction(function () use ($store, $actor, $days, $note): Store {
            $locked = Store::query()->lockForUpdate()->findOrFail($store->id);
            $now = now();
            $previousStatus = $locked->subscription_status;
            $previousEndsAt = $locked->subscription_ends_at?->toIso8601String();

            $base = $locked->subscription_status === Store::SUBSCRIPTION_ACTIVE
                && $locked->subscription_ends_at !== null
                && $locked->subscription_ends_at->greaterThan($now)
                ? $locked->subscription_ends_at->copy()
                : $now->copy();

            $newEndsAt = $base->addDays($days);

            $locked->forceFill([
                'subscription_status' => Store::SUBSCRIPTION_ACTIVE,
                'subscription_ends_at' => $newEndsAt,
                'grace_ends_at' => null,
                'suspended_manually_at' => null,
            ])->save();

            $this->audit->record(
                actor: $actor,
                action: AdminAuditLog::ACTION_TENANT_EXTENDED,
                store: $locked,
                metadata: [
                    'days' => $days,
                    'note' => $note,
                    'previous_status' => $previousStatus,
                    'previous_subscription_ends_at' => $previousEndsAt,
                    'new_subscription_ends_at' => $newEndsAt->toIso8601String(),
                ],
                description: 'Perpanjangan manual '.$days.' hari',
            );

            return $locked->fresh() ?? $locked;
        });
    }

    public function delete(Store $store, User $actor): void
    {
        StoreProvisioner::endTenancyIfInitialized();

        $storeId = $store->id;
        $slug = $store->slug;
        $name = $store->name;
        $tenantId = $store->tenant_id;

        $this->provisioner->deprovision($store);
        $store->delete();

        $this->audit->record(
            actor: $actor,
            action: AdminAuditLog::ACTION_TENANT_DELETED,
            store: null,
            metadata: [
                'store_id' => $storeId,
                'store_slug' => $slug,
                'store_name' => $name,
                'tenant_id' => $tenantId,
            ],
            description: 'Tenant dihapus permanen: '.$name,
        );
    }
}
