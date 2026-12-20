<?php

namespace App\Http\Controllers;

use App\Exceptions\InvalidPaymentCallbackException;
use App\Services\IpaymuService;
use App\Services\StoreProvisioner;
use App\Services\SubscriptionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

/**
 * Receives iPaymu payment notifications. Only a request signed with the
 * merchant VA number is processed; activation and extension happen solely
 * here, never from the browser returnUrl.
 */
class IpaymuCallbackController extends Controller
{
    public function __invoke(
        Request $request,
        IpaymuService $ipaymu,
        SubscriptionService $subscriptions,
    ): JsonResponse {
        StoreProvisioner::endTenancyIfInitialized();

        $rawBody = $request->getContent();
        $isJson = $ipaymu->callbackUsesJson($rawBody, $request->header('Content-Type'));

        try {
            $payload = $ipaymu->decodeCallback($rawBody, $isJson);
        } catch (InvalidPaymentCallbackException $e) {
            Log::warning('Rejected malformed iPaymu callback.', [
                'reason' => $e->getMessage(),
                'ip' => $request->ip(),
            ]);

            return response()->json([
                'status' => 'error',
                'message' => 'Invalid payload',
            ], 400);
        }

        $signature = $request->header('X-Signature');

        if (! is_string($signature) || trim($signature) === '') {
            $bodySignature = $payload['signature'] ?? null;
            $signature = is_string($bodySignature) ? $bodySignature : null;
        }

        if (! $ipaymu->validCallbackSignature($payload, $signature)) {
            Log::warning('Rejected iPaymu callback with invalid signature.', [
                'ip' => $request->ip(),
                'reference' => is_string($payload['reference_id'] ?? null)
                    ? $payload['reference_id']
                    : (is_string($payload['referenceId'] ?? null) ? $payload['referenceId'] : null),
            ]);

            return response()->json([
                'status' => 'error',
                'message' => 'Invalid signature',
            ], 401);
        }

        try {
            $subscriptions->processVerifiedCallback($payload);
        } catch (InvalidPaymentCallbackException $e) {
            Log::warning('Rejected verified iPaymu callback.', [
                'reason' => $e->getMessage(),
                'http_status' => $e->httpStatus,
                'reference' => $payload['reference_id'] ?? $payload['referenceId'] ?? null,
                'amount' => $payload['amount'] ?? null,
                'total' => $payload['total'] ?? null,
                'sub_total' => $payload['sub_total'] ?? null,
                'fee' => $payload['fee'] ?? null,
                'unique_code' => $payload['unique_code'] ?? null,
                'paid_off' => $payload['paid_off'] ?? null,
            ]);

            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], $e->httpStatus);
        } catch (\Throwable $e) {
            report($e);

            return response()->json([
                'status' => 'error',
                'message' => 'Processing failed',
            ], 500);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'OK',
        ]);
    }
}
