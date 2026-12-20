<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SavePromoCodeRequest;
use App\Models\AdminAuditLog;
use App\Models\PromoCode;
use App\Models\User;
use App\Services\AdminAuditService;
use App\Services\PromoCodeService;
use App\Services\StoreProvisioner;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PromoCodeController extends Controller
{
    public function __construct(
        protected PromoCodeService $promos,
        protected AdminAuditService $audit,
    ) {}

    public function index(): Response
    {
        StoreProvisioner::endTenancyIfInitialized();

        $promoCodes = PromoCode::query()
            ->latest('id')
            ->paginate(20)
            ->through(fn (PromoCode $promo): array => $this->presentPromo($promo));

        return Inertia::render('admin/promos/index', [
            'promoCodes' => $promoCodes,
            'discountTypes' => PromoCode::TYPE_LABELS,
        ]);
    }

    public function store(SavePromoCodeRequest $request): RedirectResponse
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        $promo = $this->promos->create($request->validated());

        $this->audit->record(
            actor: $actor,
            action: AdminAuditLog::ACTION_PROMO_CREATED,
            metadata: [
                'promo_code_id' => $promo->id,
                'code' => $promo->code,
                'discount_type' => $promo->discount_type,
                'discount_value' => $promo->discount_value,
                'max_redemptions' => $promo->max_redemptions,
            ],
            description: 'Kode promo dibuat: '.$promo->code,
        );

        return back()->with('success', 'Kode promo '.$promo->code.' berhasil dibuat.');
    }

    public function toggle(Request $request, PromoCode $promo): RedirectResponse
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        $updated = $this->promos->toggle($promo);

        $this->audit->record(
            actor: $actor,
            action: AdminAuditLog::ACTION_PROMO_TOGGLED,
            metadata: [
                'promo_code_id' => $updated->id,
                'code' => $updated->code,
                'is_active' => $updated->is_active,
            ],
            description: ($updated->is_active ? 'Kode promo diaktifkan: ' : 'Kode promo dinonaktifkan: ').$updated->code,
        );

        return back()->with('success', 'Status kode promo '.$updated->code.' diperbarui.');
    }

    public function destroy(Request $request, PromoCode $promo): RedirectResponse
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        $code = $promo->code;
        $promoId = $promo->id;
        $this->promos->delete($promo);

        $this->audit->record(
            actor: $actor,
            action: AdminAuditLog::ACTION_PROMO_DELETED,
            metadata: [
                'promo_code_id' => $promoId,
                'code' => $code,
            ],
            description: 'Kode promo dihapus: '.$code,
        );

        return back()->with('success', 'Kode promo '.$code.' dihapus.');
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentPromo(PromoCode $promo): array
    {
        return [
            'id' => $promo->id,
            'code' => $promo->code,
            'description' => $promo->description,
            'discount_type' => $promo->discount_type,
            'discount_type_label' => PromoCode::TYPE_LABELS[$promo->discount_type] ?? $promo->discount_type,
            'discount_value' => $promo->discount_value,
            'discount_label' => $promo->discountLabel(),
            'max_redemptions' => $promo->max_redemptions,
            'redeemed_count' => $promo->redeemed_count,
            'starts_at' => $promo->starts_at?->toIso8601String(),
            'expires_at' => $promo->expires_at?->toIso8601String(),
            'is_active' => $promo->is_active,
            'is_available' => $promo->isAvailableAt(now()),
            'created_at' => $promo->created_at?->toIso8601String(),
        ];
    }
}
