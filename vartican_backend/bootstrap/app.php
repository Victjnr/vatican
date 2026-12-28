<?php

use App\Http\Middleware\AdminTokenAuth;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'admin.token' => AdminTokenAuth::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(function (Request $request, Throwable $e): bool {
            return $request->is('api/*') || $request->expectsJson();
        });

        // Never expose raw SQL queries, DB host/port, or schema details in API responses
        $exceptions->render(function (Throwable $e, Request $request) {
            if (! ($request->is('api/*') || $request->expectsJson())) {
                return null;
            }

            if ($e instanceof QueryException || $e instanceof PDOException) {
                Log::error('Database exception on API request', [
                    'path' => $request->path(),
                    'error' => $e->getMessage(),
                ]);

                return response()->json([
                    'message' => 'Our system service is temporarily unavailable. Please try again in a moment or contact us directly via WhatsApp or phone.',
                ], 503);
            }

            // Allow standard 4xx HTTP & validation exceptions (401, 403, 404, 422, 429) to render normally,
            // but sanitize unexpected 500 runtime exceptions so internal paths/stack traces never leak.
            if (
                ! ($e instanceof \Illuminate\Validation\ValidationException) &&
                ! ($e instanceof \Illuminate\Auth\AuthenticationException) &&
                ! ($e instanceof HttpExceptionInterface && $e->getStatusCode() < 500)
            ) {
                Log::error('Unhandled API server exception', [
                    'path' => $request->path(),
                    'exception' => get_class($e),
                    'error' => $e->getMessage(),
                ]);

                return response()->json([
                    'message' => 'Something went wrong while processing your request. Please try again shortly or reach our team on WhatsApp.',
                ], 500);
            }

            return null;
        });
    })->create();
