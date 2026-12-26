<?php

namespace App\Http\Middleware;

use App\Models\AdminApiToken;
use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminTokenAuth
{
    public function handle(Request $request, Closure $next): Response
    {
        $bearer = $request->bearerToken();

        if (! $bearer || ! str_contains($bearer, '|')) {
            return $this->unauthorized('Authentication token is required.');
        }

        [$id, $plainSecret] = explode('|', $bearer, 2);

        if (! ctype_digit($id) || strlen($plainSecret) < 32) {
            return $this->unauthorized('Invalid authentication token format.');
        }

        $token = AdminApiToken::with('user')->find((int) $id);

        if (! $token || ! $token->user) {
            return $this->unauthorized('Authentication session not found.');
        }

        if ($token->isExpired()) {
            $token->delete();

            return $this->unauthorized('Authentication session has expired. Please sign in again.');
        }

        if (! hash_equals($token->token_hash, hash('sha256', $plainSecret))) {
            return $this->unauthorized('Invalid authentication credentials.');
        }

        if ($token->last_used_at === null || $token->last_used_at->lt(now()->subMinute())) {
            $token->forceFill(['last_used_at' => now()])->save();
        }

        $request->setUserResolver(fn () => $token->user);
        $request->attributes->set('admin_api_token', $token);

        return $next($request);
    }

    private function unauthorized(string $message): JsonResponse
    {
        return response()->json([
            'message' => $message,
        ], 401);
    }
}
