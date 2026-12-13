export type Store = {
    id: number;
    user_id?: number;
    tenant_id?: string | null;
    domain?: string;
    subscription_status?: string;
    name: string;
    slug: string;
    description: string | null;
    phone: string | null;
    address: string | null;
    is_active: boolean;
    products_count?: number;
    active_products_count?: number;
    categories_count?: number;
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
    image_url: string | null;
    is_active: boolean;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: { url: string | null; label: string; active: boolean }[];
};
