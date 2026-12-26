<?php

use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Unified cPanel SPA & Local Dev Web Routes
|--------------------------------------------------------------------------
| When deployed in unified single-domain mode (or when React's dist/ is copied
| into public/), any non-API route serves public/index.html so React handles
| client-side routing seamlessly without 404s on refresh.
*/

Route::fallback(function () {
    $webRoot = rtrim((string) env('PUBLIC_WEBROOT_PATH', public_path()), '/\\');
    $spaEntry = $webRoot.DIRECTORY_SEPARATOR.'index.html';

    if (File::exists($spaEntry)) {
        return response(File::get($spaEntry), 200)
            ->header('Content-Type', 'text/html; charset=UTF-8');
    }

    return response()->json([
        'system' => 'Vatican Boreholes and Solar System API',
        'status' => 'online',
        'api_base' => url('/api/v1/bootstrap'),
    ]);
});
