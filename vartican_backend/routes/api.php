<?php

use App\Http\Controllers\Api\AdminContentController;
use App\Http\Controllers\Api\AdminDashboardController;
use App\Http\Controllers\Api\AdminQuoteController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PublicSiteController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    // -------------------------------------------------------------------------
    // Public Website & Customer Quote/Consultation Endpoints
    // -------------------------------------------------------------------------
    Route::get('/bootstrap', [PublicSiteController::class, 'bootstrap']);
    Route::get('/services', [PublicSiteController::class, 'services']);
    Route::get('/estimator-packages', [PublicSiteController::class, 'estimatorPackages']);
    Route::get('/projects', [PublicSiteController::class, 'projects']);
    Route::get('/testimonials', [PublicSiteController::class, 'testimonials']);
    Route::get('/catalogues', [PublicSiteController::class, 'catalogues']);

    Route::post('/quotes', [PublicSiteController::class, 'submitQuote']);
    Route::get('/quotes/track/{referenceCode}', [PublicSiteController::class, 'trackQuote']);
    Route::post('/inquiries', [PublicSiteController::class, 'submitInquiry']);

    // -------------------------------------------------------------------------
    // Admin Authentication
    // -------------------------------------------------------------------------
    Route::post('/auth/login', [AuthController::class, 'login']);

    Route::middleware('admin.token')->group(function () {
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::put('/auth/password', [AuthController::class, 'updatePassword']);

        // ---------------------------------------------------------------------
        // Protected Admin Operations & CMS Endpoints
        // ---------------------------------------------------------------------
        Route::prefix('admin')->group(function () {
            Route::get('/overview', [AdminDashboardController::class, 'overview']);

            // Quote & Free Site Consultation Pipeline
            Route::get('/quotes', [AdminQuoteController::class, 'index']);
            Route::get('/quotes/{quote}', [AdminQuoteController::class, 'show']);
            Route::patch('/quotes/{quote}', [AdminQuoteController::class, 'update']);
            Route::delete('/quotes/{quote}', [AdminQuoteController::class, 'destroy']);

            // Contact Inquiries
            Route::get('/inquiries', [AdminContentController::class, 'inquiriesIndex']);
            Route::patch('/inquiries/{inquiry}', [AdminContentController::class, 'inquiriesUpdate']);
            Route::delete('/inquiries/{inquiry}', [AdminContentController::class, 'inquiriesDestroy']);

            // Services Catalog
            Route::get('/services', [AdminContentController::class, 'servicesIndex']);
            Route::post('/services', [AdminContentController::class, 'servicesStore']);
            Route::put('/services/{service}', [AdminContentController::class, 'servicesUpdate']);
            Route::delete('/services/{service}', [AdminContentController::class, 'servicesDestroy']);

            // Cost Estimator Packages (supports PUT JSON and POST multipart file upload)
            Route::get('/estimator-packages', [AdminContentController::class, 'packagesIndex']);
            Route::post('/estimator-packages', [AdminContentController::class, 'packagesStore']);
            Route::put('/estimator-packages/{package}', [AdminContentController::class, 'packagesUpdate']);
            Route::post('/estimator-packages/{package}', [AdminContentController::class, 'packagesUpdate']);
            Route::delete('/estimator-packages/{package}', [AdminContentController::class, 'packagesDestroy']);

            // Portfolio Projects (supports both PUT JSON and POST multipart file upload)
            Route::get('/projects', [AdminContentController::class, 'projectsIndex']);
            Route::post('/projects', [AdminContentController::class, 'projectsStore']);
            Route::put('/projects/{project}', [AdminContentController::class, 'projectsUpdate']);
            Route::post('/projects/{project}', [AdminContentController::class, 'projectsUpdate']);
            Route::delete('/projects/{project}', [AdminContentController::class, 'projectsDestroy']);

            // Customer Testimonials
            Route::get('/testimonials', [AdminContentController::class, 'testimonialsIndex']);
            Route::post('/testimonials', [AdminContentController::class, 'testimonialsStore']);
            Route::put('/testimonials/{testimonial}', [AdminContentController::class, 'testimonialsUpdate']);
            Route::delete('/testimonials/{testimonial}', [AdminContentController::class, 'testimonialsDestroy']);

            // Company & Contact Settings
            Route::get('/settings', [AdminContentController::class, 'settingsIndex']);
            Route::put('/settings', [AdminContentController::class, 'settingsUpdate']);
        });
    });
});
