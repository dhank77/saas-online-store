export type AdminTenantOwner = {
    id: number | null;
    name: string | null;
    email: string | null;
};

export type AdminTenant = {
    id: number;
    name: string;
    slug: string;
    domain: string;
    subscription_status: string;
    subscription_status_label: string;
    trial_ends_at: string | null;
    subscription_ends_at: string | null;
    grace_ends_at: string | null;
    suspended_manually_at: string | null;
    is_active: boolean;
    tenant_id: string | null;
    owner: AdminTenantOwner;
    created_at: string | null;
};

export type AdminTenantDetail = Omit<AdminTenant, 'owner'> & {
    owner: (AdminTenantOwner & { created_at?: string | null }) | null;
    description: string | null;
    phone: string | null;
    address: string | null;
    tenant_id: string | null;
    is_provisioned: boolean;
    subscription_status_label: string;
    subscription_ends_at: string | null;
    grace_ends_at: string | null;
};

export type AdminPayment = {
    id: number;
    reference: string;
    status: string;
    status_label: string;
    amount: number;
    discount_amount: number;
    promo_code: string | null;
    paid_at: string | null;
    period_start: string | null;
    period_end: string | null;
    created_at: string | null;
};

export type AdminAuditLog = {
    id: number;
    actor_id: number | null;
    actor_email: string | null;
    store_id: number | null;
    action: string;
    description: string | null;
    metadata: Record<string, unknown> | null;
    ip_address: string | null;
    user_agent?: string | null;
    created_at: string | null;
};

export type PromoCode = {
    id: number;
    code: string;
    description: string | null;
    discount_type: string;
    discount_type_label: string;
    discount_value: number;
    discount_label: string;
    max_redemptions: number | null;
    redeemed_count: number;
    starts_at: string | null;
    expires_at: string | null;
    is_active: boolean;
    is_available: boolean;
    created_at: string | null;
};

export type BackupRun = {
    id: number;
    disk: string;
    filename: string;
    status: string;
    size_bytes: number | null;
    tenant_count: number;
    failure_reason: string | null;
    started_at: string | null;
    finished_at: string | null;
    restore_tested_at: string | null;
    restore_test_result: string | null;
    restore_test_message: string | null;
};

export type ErrorEventItem = {
    id: number;
    level: string;
    exception_class: string | null;
    message: string | null;
    location: string | null;
    occurred_at: string;
};

export type AdminMetrics = {
    tenants_total: number;
    trial_count: number;
    active_count: number;
    grace_count: number;
    suspended_count: number;
    users_total: number;
    new_tenants_30_days: number;
    active_promo_codes: number;
    revenue_this_month: number;
    revenue_last_month: number;
    paid_transactions_this_month: number;
    month_label: string;
};
