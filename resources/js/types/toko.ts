export type StoreTemplateKey = 'default' | 'sepatu' | 'mizanstore';

export type DomainSetupConfig = {
    central_domain: string;
    cname_target: string;
    server_ip: string | null;
};

export type DnsCheckResult = {
    domain: string | null;
    verified: boolean;
    status: 'verified' | 'pending' | 'misconfigured' | 'none';
    detected_cname: string[];
    detected_ips: string[];
    expected_cname: string;
    expected_ip: string | null;
    message: string;
    hosting_status?:
        | 'active'
        | 'provisioning_ssl'
        | 'docroot_mismatch'
        | 'cpanel_error'
        | 'manual_required'
        | 'not_checked';
    ssl_active?: boolean;
    autossl_triggered?: boolean;
    expected_docroot?: string | null;
    hosting_message?: string | null;
};

export type StoreTemplateOption = {
    key: StoreTemplateKey;
    name: string;
    category: string;
    description: string;
    accent: string;
    highlights: string[];
};

export type Store = {
    id: number;
    user_id?: number;
    tenant_id?: string | null;
    domain?: string;
    subscription_status?: string;
    subscription_status_label?: string;
    trial_ends_at?: string | null;
    subscription_ends_at?: string | null;
    grace_ends_at?: string | null;
    billing_url?: string;
    name: string;
    slug: string;
    custom_domain?: string | null;
    description: string | null;
    phone: string | null;
    address: string | null;
    shipping_mode?: 'flat' | 'per_kg';
    shipping_flat_cost?: number;
    shipping_per_kg_cost?: number;
    bank_name?: string | null;
    bank_account_number?: string | null;
    bank_account_name?: string | null;
    payment_instructions?: string | null;
    payment_gateway_url?: string | null;
    whatsapp_template?: string | null;
    is_active: boolean;
    template?: StoreTemplateKey;
    products_count?: number;
    active_products_count?: number;
    categories_count?: number;
    orders_count?: number;
    new_orders_count?: number;
    storefront_url?: string;
    created_at?: string;
    updated_at?: string;
};

export type Category = {
    id: number;
    store_id?: number;
    name: string;
    slug: string;
    description: string | null;
    products_count?: number;
};

export type Product = {
    id: number;
    store_id?: number;
    category_id: number | null;
    category?: Category | null;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    stock: number;
    weight_grams: number;
    image_url: string | null;
    is_active: boolean;
};

export type CartItem = Product & {
    quantity: number;
    line_total: number;
    in_stock: boolean;
};

export type OrderItem = {
    product_name: string;
    product_price: number;
    quantity: number;
    line_total: number;
};

export type OrderSummary = {
    code: string;
    buyer_name: string;
    buyer_phone: string;
    status: string;
    status_label: string;
    payment_method: string;
    payment_method_label: string;
    total: number;
    has_proof: boolean;
    created_at: string | null;
};

export type OrderDetail = OrderSummary & {
    buyer_address: string;
    notes: string | null;
    shipping_method: string;
    shipping_cost: number;
    subtotal: number;
    items: OrderItem[];
    proof_url: string | null;
    whatsapp_url: string;
    whatsapp_message: string;
};

export type TrackedOrder = {
    code: string;
    status: string;
    status_label: string;
    payment_method: string;
    payment_method_label: string;
    buyer_name: string;
    buyer_phone: string;
    buyer_address: string;
    notes: string | null;
    shipping_method: string;
    shipping_cost: number;
    subtotal: number;
    total: number;
    created_at: string | null;
    items: OrderItem[];
    has_proof: boolean;
    proof_url: string | null;
    can_upload_proof: boolean;
};

export type StatusOption = {
    value: string;
    label: string;
};

export type SubscriptionPayment = {
    id: number;
    reference: string;
    status: string;
    status_label: string;
    amount: number;
    discount_amount?: number;
    promo_code?: string | null;
    payment_channel: string | null;
    payment_method: string | null;
    paid_at: string | null;
    period_start: string | null;
    period_end: string | null;
    created_at: string | null;
    invoice_url: string | null;
};

export type SubscriptionState = {
    status: string;
    status_label: string;
    trial_ends_at: string | null;
    subscription_ends_at: string | null;
    grace_ends_at: string | null;
    is_suspended: boolean;
};

export type BillingPlan = {
    product_name: string;
    price: number;
    currency: string;
    trial_days: number;
    grace_days: number;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: { url: string | null; label: string; active: boolean }[];
};
