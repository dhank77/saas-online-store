<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\Store;
use App\Services\CustomDomainService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Gate;

class DomainDnsCheckController extends Controller
{
    public function __invoke(Store $store, CustomDomainService $customDomains): JsonResponse
    {
        Gate::authorize('view', $store);

        $customDomain = trim((string) $store->custom_domain);

        if ($customDomain === '') {
            return response()->json([
                'domain' => null,
                'verified' => false,
                'status' => 'none',
                'detected_cname' => [],
                'detected_ips' => [],
                'expected_cname' => $customDomains->cnameTarget(),
                'expected_ip' => $customDomains->serverIp(),
                'message' => 'Toko ini belum menggunakan domain kustom.',
            ], 422);
        }

        return response()->json($customDomains->checkDns($customDomain));
    }
}
