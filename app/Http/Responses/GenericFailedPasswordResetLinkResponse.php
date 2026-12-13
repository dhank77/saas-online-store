<?php

namespace App\Http\Responses;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\ValidationException;
use Laravel\Fortify\Contracts\FailedPasswordResetLinkRequestResponse;
use Symfony\Component\HttpFoundation\Response;

/**
 * Anti-enumeration: an unknown email gets exactly the same response as a
 * known one (reset link "sent"), so the forgot-password form cannot be
 * used to probe which addresses have accounts.
 */
class GenericFailedPasswordResetLinkResponse implements FailedPasswordResetLinkRequestResponse
{
    public function __construct(protected string $status) {}

    public function toResponse($request): Response
    {
        // RESET_THROTTLED only occurs for existing users; answering with the
        // generic success keeps the responses indistinguishable.
        if (! in_array($this->status, [Password::INVALID_USER, Password::RESET_THROTTLED], true)) {
            if ($request->wantsJson()) {
                throw ValidationException::withMessages([
                    'email' => [trans($this->status)],
                ]);
            }

            return back()
                ->withInput($request->only('email'))
                ->withErrors(['email' => trans($this->status)]);
        }

        if ($request->wantsJson()) {
            return new JsonResponse(['message' => trans(Password::RESET_LINK_SENT)], 200);
        }

        return back()->with('status', trans(Password::RESET_LINK_SENT));
    }
}
