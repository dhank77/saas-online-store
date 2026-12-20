<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\DeleteTenantRequest;
use App\Http\Requests\Admin\ExtendTenantRequest;
use App\Http\Requests\Admin\ReactivateTenantRequest;
use App\Http\Requests\Admin\SuspendTenantRequest;
use App\Models\AdminAuditLog;
use App\Models\Store;
use App\Models\SubscriptionPayment;
use App\Models\User;
use App\Services\AdminTenantService;
use App\Services\StoreProvisioner;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TenantController extends Controller
{
    public function __construct(protected AdminTenantService $tenants) {}

    public function index(Request $request): Response
    {
        StoreProvisioner::endTenancyIfInitialized();

        $status = $request->string('status')->toString();
        $search = trim($request->string('search')->toString());

        $stores = Store::query()
            ->with('user')
            ->when(in_array($status, [
                Store::SUBSCRIPTION_TRIAL,
                Store::SUBSCRIPTION_ACTIVE,
                Store::SUBSCRIPTION_GRACE,
                Store::SUBSCRIPTION_SUSPENDED,
            ], true), fn ($query) => $query->where('subscription_status', $status))
            ->when($search !== '', function ($query) use ($search): void {
                $like = '%'.str_replace(['%', '_'], ['\%', '\_'], $search).'%';
                $query->where(function ($nested) use ($like): void {
                    $nested->where('name', 'like', $like)
                        ->orWhere('slug', 'like', $like)
                        ->orWhereHas('user', function ($userQuery) use ($like): void {
                            $userQuery->where('email', 'like', $like)
                                ->orWhere('name', 'like', $like);
                        });
                });
            })
            ->latest('id')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Store $store): array => $this->presentTenant($store));

        return Inertia::render('admin/tenants/index', [
            'tenants' => $stores,
            'filters' => [
                'status' => $status,
                'search' => $search,
            ],
        ]);
    }

    public function show(Store $store): Response
    {
        StoreProvisioner::endTenancyIfInitialized();

        $store->load('user');

        $payments = $store->payments()
            ->with('promoCode')
            ->latest('id')
            ->limit(10)
            ->get()
            ->map(fn (SubscriptionPayment $payment): array => [
                'id' => $payment->id,
                'reference' => $payment->reference,
                'status' => $payment->status,
                'status_label' => SubscriptionPayment::STATUS_LABELS[$payment->status] ?? ucfirst($payment->status),
                'amount' => $payment->amount,
                'discount_amount' => $payment->discount_amount,
                'promo_code' => $payment->promoCode?->code,
                'paid_at' => $payment->paid_at?->toIso8601String(),
                'period_start' => $payment->period_start?->toIso8601String(),
                'period_end' => $payment->period_end?->toIso8601String(),
                'created_at' => $payment->created_at?->toIso8601String(),
            ])
            ->values();

        $auditLogs = AdminAuditLog::query()
            ->where('store_id', $store->id)
            ->latest('id')
            ->limit(25)
            ->get()
            ->map(fn (AdminAuditLog $log): array => $this->presentAuditLog($log))
            ->values();

        return Inertia::render('admin/tenants/show', [
            'tenant' => [
                ...$this->presentTenant($store),
                'owner' => $store->user instanceof User ? [
                    'id' => $store->user->id,
                    'name' => $store->user->name,
                    'email' => $store->user->email,
                    'created_at' => $store->user->created_at?->toIso8601String(),
                ] : null,
                'description' => $store->description,
                'phone' => $store->phone,
                'address' => $store->address,
                'tenant_id' => $store->tenant_id,
                'is_provisioned' => $store->isProvisioned(),
                'subscription_status_label' => $store->subscriptionStatusLabel(),
                'subscription_ends_at' => $store->subscription_ends_at?->toIso8601String(),
                'grace_ends_at' => $store->grace_ends_at?->toIso8601String(),
            ],
            'payments' => $payments,
            'auditLogs' => $auditLogs,
        ]);
    }

    public function suspend(SuspendTenantRequest $request, Store $store): RedirectResponse
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        $this->tenants->suspend($store, $actor, (string) $request->validated('reason'));

        return back()->with('success', 'Tenant '.$store->name.' berhasil disuspend.');
    }

    public function reactivate(ReactivateTenantRequest $request, Store $store): RedirectResponse
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        $note = $request->validated('note');

        $this->tenants->reactivate($store, $actor, is_string($note) ? $note : null);

        return back()->with('success', 'Tenant '.$store->name.' berhasil diaktifkan kembali.');
    }

    public function extend(ExtendTenantRequest $request, Store $store): RedirectResponse
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        $days = (int) $request->validated('days');
        $note = $request->validated('note');

        $this->tenants->extend($store, $actor, $days, is_string($note) ? $note : null);

        return back()->with('success', 'Langganan tenant '.$store->name.' diperpanjang '.$days.' hari.');
    }

    public function destroy(DeleteTenantRequest $request, Store $store): RedirectResponse
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        $name = $store->name;
        $this->tenants->delete($store, $actor);

        return redirect()->route('admin.tenants.index')
            ->with('success', 'Tenant '.$name.' dan seluruh datanya telah dihapus.');
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentTenant(Store $store): array
    {
        return [
            'id' => $store->id,
            'name' => $store->name,
            'slug' => $store->slug,
            'domain' => $store->domain,
            'subscription_status' => $store->subscription_status,
            'subscription_status_label' => $store->subscriptionStatusLabel(),
            'trial_ends_at' => $store->trial_ends_at?->toIso8601String(),
            'subscription_ends_at' => $store->subscription_ends_at?->toIso8601String(),
            'grace_ends_at' => $store->grace_ends_at?->toIso8601String(),
            'suspended_manually_at' => $store->suspended_manually_at?->toIso8601String(),
            'is_active' => $store->is_active,
            'tenant_id' => $store->tenant_id,
            'owner' => [
                'id' => $store->user?->id,
                'name' => $store->user?->name,
                'email' => $store->user?->email,
            ],
            'created_at' => $store->created_at?->toIso8601String(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentAuditLog(AdminAuditLog $log): array
    {
        return [
            'id' => $log->id,
            'actor_id' => $log->actor_id,
            'actor_email' => $log->actor_email,
            'store_id' => $log->store_id,
            'action' => $log->action,
            'description' => $log->description,
            'metadata' => $log->metadata,
            'ip_address' => $log->ip_address,
            'created_at' => $log->created_at?->toIso8601String(),
        ];
    }
}
