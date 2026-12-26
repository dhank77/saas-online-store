<?php

namespace App\Models;

use Database\Factories\StoreFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * Central control-plane record for a tenant shop.
 * 1 store = 1 tenant = 1 subdomain = 1 database (multi-database tenancy).
 * Catalog and orders live in the tenant database, not here.
 *
 * @property int $id
 * @property int $user_id
 * @property string|null $tenant_id
 * @property string $name
 * @property string $slug
 * @property string|null $description
 * @property string|null $phone
 * @property string|null $address
 * @property string $shipping_mode
 * @property int $shipping_flat_cost
 * @property int $shipping_per_kg_cost
 * @property string|null $bank_name
 * @property string|null $bank_account_number
 * @property string|null $bank_account_name
 * @property string|null $payment_instructions
 * @property string|null $payment_gateway_url
 * @property string|null $whatsapp_template
 * @property bool $is_active
 * @property string $template
 * @property string $subscription_status
 * @property Carbon|null $trial_ends_at
 * @property Carbon|null $subscription_ends_at
 * @property Carbon|null $grace_ends_at
 * @property Carbon|null $suspended_manually_at
 * @property string|null $custom_domain
 * @property string $domain
 * @property int $products_count
 * @property int $active_products_count
 * @property int $categories_count
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'user_id', 'tenant_id', 'name', 'slug', 'custom_domain', 'description', 'phone', 'address',
    'shipping_mode', 'shipping_flat_cost', 'shipping_per_kg_cost',
    'bank_name', 'bank_account_number', 'bank_account_name',
    'payment_instructions', 'payment_gateway_url', 'whatsapp_template',
    'is_active', 'template', 'subscription_status', 'trial_ends_at', 'subscription_ends_at', 'grace_ends_at',
])]
class Store extends Model
{
    // Note: no GeneratesUniqueSlug trait here. The slug is the tenant's
    // subdomain identity — it must never change implicitly when the shop
    // name changes. Uniqueness is enforced by form validation + the
    // unique index, and explicit changes go through StoreProvisioner.
    /** @use HasFactory<StoreFactory> */
    use HasFactory;

    public const TEMPLATE_DEFAULT = 'default';

    public const TEMPLATE_SEPATU = 'sepatu';

    public const TEMPLATE_MIZANSTORE = 'mizanstore';

    /** @var list<string> */
    public const TEMPLATE_KEYS = [
        self::TEMPLATE_DEFAULT,
        self::TEMPLATE_SEPATU,
        self::TEMPLATE_MIZANSTORE,
    ];

    /**
     * @return list<array{
     *     key: string,
     *     name: string,
     *     category: string,
     *     description: string,
     *     accent: string,
     *     highlights: list<string>,
     * }>
     */
    public static function availableTemplates(): array
    {
        return [
            [
                'key' => self::TEMPLATE_DEFAULT,
                'name' => 'Katalog Marketplace',
                'category' => 'Umum & Elektronik',
                'description' => 'Tata letak marketplace modern dengan banner promo dinamis, bar pencarian cepat, dan grid produk padat informasi.',
                'accent' => '#0077FF',
                'highlights' => ['Banner promo multi-slide', 'Filter kategori instan', 'Grid katalog informatif'],
            ],
            [
                'key' => self::TEMPLATE_SEPATU,
                'name' => 'Sepatu & Fashion',
                'category' => 'Alas Kaki & Brand D2C',
                'description' => 'Tampilan brand fashion berkarakter dengan bar pengumuman hijau zamrud, hero penuh, dan kartu produk berbingkai lengkap dengan badge hemat.',
                'accent' => '#0A6B4E',
                'highlights' => ['Bar promo hijau zamrud', 'Kartu produk berbingkai fitur', 'Tombol bantuan WhatsApp mengambang'],
            ],
            [
                'key' => self::TEMPLATE_MIZANSTORE,
                'name' => 'Mizanstore & Buku',
                'category' => 'Buku, Hobi & Editorial',
                'description' => 'Gaya toko buku editorial dengan aksen merah khas, rak koleksi berkartu promo warna-warni di sisi kiri, dan footer informasi lengkap.',
                'accent' => '#E03131',
                'highlights' => ['Rak kategori berkartu warna', 'Kartu produk bergaya sampul', 'Footer merah khas dengan info toko'],
            ],
        ];
    }

    public const SUBSCRIPTION_TRIAL = 'trial';

    public const SUBSCRIPTION_ACTIVE = 'active';

    public const SUBSCRIPTION_GRACE = 'grace';

    public const SUBSCRIPTION_SUSPENDED = 'suspended';

    /** @var array<string, string> */
    public const SUBSCRIPTION_STATUS_LABELS = [
        self::SUBSCRIPTION_TRIAL => 'Masa Trial',
        self::SUBSCRIPTION_ACTIVE => 'Aktif',
        self::SUBSCRIPTION_GRACE => 'Masa Tenggang',
        self::SUBSCRIPTION_SUSPENDED => 'Suspended',
    ];

    /** @var list<string> */
    protected $appends = ['domain'];

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** @return BelongsTo<Tenant, $this> */
    public function tenant(): BelongsTo
    {
        return $this->belongsTo(Tenant::class, 'tenant_id');
    }

    public function isProvisioned(): bool
    {
        return $this->tenant_id !== null;
    }

    /** @return HasMany<SubscriptionPayment, $this> */
    public function payments(): HasMany
    {
        return $this->hasMany(SubscriptionPayment::class);
    }

    /** @return HasMany<SubscriptionReminder, $this> */
    public function reminders(): HasMany
    {
        return $this->hasMany(SubscriptionReminder::class);
    }

    public function isSubscriptionSuspended(): bool
    {
        return $this->subscription_status === self::SUBSCRIPTION_SUSPENDED;
    }

    public function subscriptionStatusLabel(): string
    {
        return self::SUBSCRIPTION_STATUS_LABELS[$this->subscription_status] ?? ucfirst($this->subscription_status);
    }

    /**
     * @return Attribute<non-falsy-string, never>
     */
    protected function domain(): Attribute
    {
        return Attribute::get(function (): string {
            $customDomain = $this->getAttribute('custom_domain');

            if (is_string($customDomain) && $customDomain !== '') {
                return $customDomain;
            }

            $centralDomain = config('tenancy.identification.central_domains')[0] ?? 'localhost';

            return $this->slug.'.'.$centralDomain;
        });
    }

    /**
     * @param  Builder<Store>  $query
     * @return Builder<Store>
     */
    #[Scope]
    protected function active(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'shipping_flat_cost' => 'integer',
            'shipping_per_kg_cost' => 'integer',
            'trial_ends_at' => 'datetime',
            'subscription_ends_at' => 'datetime',
            'grace_ends_at' => 'datetime',
            'suspended_manually_at' => 'datetime',
        ];
    }
}
