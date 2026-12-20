<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminAuditLog;
use App\Models\PromoCode;
use App\Models\Store;
use App\Models\SubscriptionPayment;
use App\Models\User;
use App\Services\StoreProvisioner;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        StoreProvisioner::endTenancyIfInitialized();

        $statusCounts = Store::query()
            ->selectRaw('subscription_status, COUNT(*) as total')
            ->groupBy('subscription_status')
            ->pluck('total', 'subscription_status');

        $startOfMonth = now()->startOfMonth();
        $startOfLastMonth = now()->subMonthNoOverflow()->startOfMonth();
        $endOfLastMonth = now()->subMonthNoOverflow()->endOfMonth();

        $revenueThisMonth = (int) SubscriptionPayment::query()
            ->where('status', SubscriptionPayment::STATUS_PAID)
            ->whereBetween('paid_at', [$startOfMonth, now()])
            ->sum('amount');

        $revenueLastMonth = (int) SubscriptionPayment::query()
            ->where('status', SubscriptionPayment::STATUS_PAID)
            ->whereBetween('paid_at', [$startOfLastMonth, $endOfLastMonth])
            ->sum('amount');

        $paidTransactionsThisMonth = SubscriptionPayment::query()
            ->where('status', SubscriptionPayment::STATUS_PAID)
            ->whereBetween('paid_at', [$startOfMonth, now()])
            ->count();

        return Inertia::render('admin/dashboard', [
            'metrics' => [
                'tenants_total' => Store::query()->count(),
                'trial_count' => (int) ($statusCounts[Store::SUBSCRIPTION_TRIAL] ?? 0),
                'active_count' => (int) ($statusCounts[Store::SUBSCRIPTION_ACTIVE] ?? 0),
                'grace_count' => (int) ($statusCounts[Store::SUBSCRIPTION_GRACE] ?? 0),
                'suspended_count' => (int) ($statusCounts[Store::SUBSCRIPTION_SUSPENDED] ?? 0),
                'users_total' => User::query()->count(),
                'new_tenants_30_days' => Store::query()->where('created_at', '>=', now()->subDays(30))->count(),
                'active_promo_codes' => PromoCode::query()
                    ->where('is_active', true)
                    ->where(function ($query): void {
                        $query->whereNull('expires_at')->orWhere('expires_at', '>', now());
                    })
                    ->count(),
                'revenue_this_month' => $revenueThisMonth,
                'revenue_last_month' => $revenueLastMonth,
                'paid_transactions_this_month' => $paidTransactionsThisMonth,
                'month_label' => Carbon::now()->translatedFormat('F Y'),
            ],
            'recentTenants' => Store::query()
                ->with('user')
                ->latest('id')
                ->limit(5)
                ->get()
                ->map(fn (Store $store): array => [
                    'id' => $store->id,
                    'name' => $store->name,
                    'slug' => $store->slug,
                    'domain' => $store->domain,
                    'subscription_status' => $store->subscription_status,
                    'subscription_status_label' => $store->subscriptionStatusLabel(),
                    'owner_name' => $store->user?->name,
                    'owner_email' => $store->user?->email,
                    'created_at' => $store->created_at?->toIso8601String(),
                ])
                ->values(),
            'recentAuditLogs' => AdminAuditLog::query()
                ->latest('id')
                ->limit(6)
                ->get()
                ->map(fn (AdminAuditLog $log): array => [
                    'id' => $log->id,
                    'action' => $log->action,
                    'description' => $log->description,
                    'actor_email' => $log->actor_email,
                    'store_id' => $log->store_id,
                    'created_at' => $log->created_at?->toIso8601String(),
                ])
                ->values(),
        ]);
    }
}
