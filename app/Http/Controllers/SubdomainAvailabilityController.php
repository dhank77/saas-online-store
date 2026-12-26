<?php

namespace App\Http\Controllers;

use App\Models\Store;
use App\Services\CustomDomainService;
use App\Services\StoreProvisioner;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SubdomainAvailabilityController extends Controller
{
    public function __invoke(Request $request, CustomDomainService $customDomains): JsonResponse
    {
        $rawDomain = trim((string) $request->query('domain', ''));

        if ($rawDomain !== '') {
            return $this->checkDomain(CustomDomainService::normalizeInput($rawDomain), $customDomains);
        }

        $slug = strtolower(trim((string) $request->query('slug', '')));

        if ($slug === '' || preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug) !== 1 || strlen($slug) < 3 || strlen($slug) > 30) {
            return response()->json([
                'available' => false,
                'reason' => 'invalid',
                'message' => 'Subdomain harus 3–30 karakter: huruf kecil, angka, dan hyphen.',
            ]);
        }

        if (StoreProvisioner::isReservedSlug($slug)) {
            return response()->json([
                'available' => false,
                'reason' => 'reserved',
                'message' => 'Subdomain ini dilindungi dan tidak bisa dipakai.',
            ]);
        }

        $domain = $slug.'.'.StoreProvisioner::centralDomain();
        $taken = Store::where('slug', $slug)->exists()
            || DB::table('domains')->where('domain', $domain)->exists();

        if ($taken) {
            return response()->json([
                'available' => false,
                'reason' => 'taken',
                'message' => 'Subdomain sudah dipakai toko lain.',
            ]);
        }

        return response()->json([
            'available' => true,
            'reason' => 'available',
            'message' => 'Subdomain tersedia: '.$domain,
        ]);
    }

    /**
     * Availability check for a full custom domain (e.g. toko.kedai.jabardigital.id).
     */
    private function checkDomain(string $domain, CustomDomainService $customDomains): JsonResponse
    {
        if (preg_match('/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/', $domain) !== 1) {
            return response()->json([
                'available' => false,
                'reason' => 'invalid',
                'message' => 'Domain harus format hostname tanpa http/https (mis. toko.kedai.jabardigital.id).',
            ]);
        }

        if ($customDomains->isForbiddenCustomDomain($domain)) {
            return response()->json([
                'available' => false,
                'reason' => 'reserved',
                'message' => 'Domain ini dilindungi oleh platform dan tidak bisa dipakai.',
            ]);
        }

        $taken = DB::table('domains')->where('domain', $domain)->exists();

        if ($taken) {
            return response()->json([
                'available' => false,
                'reason' => 'taken',
                'message' => 'Domain sudah dipakai.',
            ]);
        }

        return response()->json([
            'available' => true,
            'reason' => 'available',
            'message' => 'Domain tersedia: '.$domain,
        ]);
    }
}
