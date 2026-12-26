<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CompanySetting;
use App\Models\ContactInquiry;
use App\Models\EstimatorPackage;
use App\Models\Project;
use App\Models\QuoteRequest;
use App\Models\Service;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicSiteController extends Controller
{
    private const ZIMBABWE_PROVINCES = [
        'Harare',
        'Mashonaland East',
        'Mashonaland West',
        'Mashonaland Central',
        'Bulawayo',
        'Manicaland',
        'Midlands',
        'Masvingo',
        'Matabeleland North',
        'Matabeleland South',
    ];

    public function bootstrap(): JsonResponse
    {
        return response()->json([
            'settings' => CompanySetting::allAsMap(),
            'services' => Service::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get(),
            'estimator_packages' => EstimatorPackage::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get(),
            'projects' => Project::query()
                ->where('is_published', true)
                ->orderByDesc('is_featured')
                ->orderByDesc('completed_date')
                ->orderByDesc('id')
                ->get(),
            'testimonials' => Testimonial::query()
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->orderByDesc('id')
                ->get(),
            'provinces' => self::ZIMBABWE_PROVINCES,
        ]);
    }

    public function services(Request $request): JsonResponse
    {
        $query = Service::query()->where('is_active', true);

        if ($request->filled('category') && in_array($request->string('category')->toString(), ['borehole', 'solar'], true)) {
            $query->where('category', $request->string('category')->toString());
        }

        return response()->json([
            'data' => $query->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function estimatorPackages(Request $request): JsonResponse
    {
        $query = EstimatorPackage::query()->where('is_active', true);

        if ($request->filled('category')) {
            $query->where('category', $request->string('category')->toString());
        }

        return response()->json([
            'data' => $query->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function projects(Request $request): JsonResponse
    {
        $query = Project::query()->where('is_published', true);

        if ($request->filled('category') && $request->string('category')->toString() !== 'all') {
            $query->where('category', $request->string('category')->toString());
        }

        return response()->json([
            'data' => $query->orderByDesc('is_featured')->orderByDesc('completed_date')->orderByDesc('id')->get(),
        ]);
    }

    public function testimonials(): JsonResponse
    {
        return response()->json([
            'data' => Testimonial::query()
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->orderByDesc('id')
                ->get(),
        ]);
    }

    public function submitQuote(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_name' => ['required', 'string', 'max:160'],
            'phone' => ['required', 'string', 'max:40'],
            'whatsapp_number' => ['nullable', 'string', 'max:40'],
            'email' => ['nullable', 'email', 'max:160'],
            'province' => ['required', 'string', 'max:100'],
            'town_or_area' => ['required', 'string', 'max:160'],
            'property_type' => ['required', 'string', 'in:residential,farm_plot,commercial,institution'],
            'service_category' => ['required', 'string', 'in:borehole,solar,both'],
            'selected_services' => ['nullable', 'array', 'max:15'],
            'selected_services.*' => ['string', 'max:160'],
            'preferred_visit_date' => ['nullable', 'date'],
            'request_free_consultation' => ['boolean'],
            'estimated_depth_meters' => ['nullable', 'integer', 'min:20', 'max:300'],
            'solar_preference' => ['nullable', 'string', 'max:160'],
            'estimator_snapshot' => ['nullable', 'array'],
            'estimated_total_usd' => ['nullable', 'numeric', 'min:0', 'max:500000'],
            'notes' => ['nullable', 'string', 'max:2000'],
            'payment_acknowledgment' => ['boolean'],
        ]);

        $quote = QuoteRequest::create([
            ...$validated,
            'reference_code' => QuoteRequest::generateReferenceCode(),
            'request_free_consultation' => $validated['request_free_consultation'] ?? true,
            'payment_acknowledgment' => $validated['payment_acknowledgment'] ?? true,
            'status' => 'new',
        ]);

        $settings = CompanySetting::allAsMap();
        $waDigits = preg_replace('/\D+/', '', $settings['whatsapp_number'] ?? '263771412826');

        $servicesText = ! empty($quote->selected_services)
            ? implode(', ', $quote->selected_services)
            : ucfirst($quote->service_category).' Services';

        $waLines = [
            "Hello Vatican Boreholes & Solar System! 👋",
            "I have submitted a Free Site Consultation & Quote Request.",
            "• Reference: *{$quote->reference_code}*",
            "• Name: {$quote->customer_name}",
            "• Location: {$quote->town_or_area}, {$quote->province}",
            "• Services: {$servicesText}",
        ];

        if ($quote->estimated_depth_meters) {
            $waLines[] = "• Target Depth: {$quote->estimated_depth_meters}m";
        }
        if ($quote->estimated_total_usd) {
            $waLines[] = '• Estimated Package Budget: $'.number_format((float) $quote->estimated_total_usd, 2).' USD';
        }
        if ($quote->preferred_visit_date) {
            $waLines[] = '• Preferred Site Visit Date: '.$quote->preferred_visit_date->format('Y-m-d');
        }

        $whatsappUrl = "https://wa.me/{$waDigits}?text=".rawurlencode(implode("\n", $waLines));

        return response()->json([
            'message' => 'Your Free Site Consultation & Quote Request has been received! Our engineering team will contact you shortly.',
            'reference_code' => $quote->reference_code,
            'quote' => $quote,
            'whatsapp_url' => $whatsappUrl,
        ], 201);
    }

    public function trackQuote(Request $request, string $referenceCode): JsonResponse
    {
        $normalized = strtoupper(trim($referenceCode));
        $quote = QuoteRequest::where('reference_code', $normalized)->first();

        if (! $quote) {
            return response()->json([
                'message' => 'No quote request found matching that reference code.',
            ], 404);
        }

        // Optional phone last-4 verification for extra privacy if provided
        $phoneDigits = preg_replace('/\D+/', '', (string) $request->query('phone_last4', ''));
        $storedDigits = preg_replace('/\D+/', '', $quote->phone);

        if ($phoneDigits !== '' && strlen($storedDigits) >= 4 && ! str_ends_with($storedDigits, substr($phoneDigits, -4))) {
            return response()->json([
                'message' => 'Phone verification digits did not match this reference code.',
            ], 403);
        }

        return response()->json([
            'reference_code' => $quote->reference_code,
            'customer_name' => $quote->customer_name,
            'province' => $quote->province,
            'town_or_area' => $quote->town_or_area,
            'service_category' => $quote->service_category,
            'selected_services' => $quote->selected_services,
            'status' => $quote->status,
            'preferred_visit_date' => $quote->preferred_visit_date?->format('Y-m-d'),
            'scheduled_visit_at' => $quote->scheduled_visit_at?->toIso8601String(),
            'estimated_total_usd' => $quote->estimated_total_usd,
            'quoted_amount_usd' => $quote->quoted_amount_usd,
            'submitted_at' => $quote->created_at?->toIso8601String(),
        ]);
    }

    public function submitInquiry(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'phone' => ['required', 'string', 'max:40'],
            'email' => ['nullable', 'email', 'max:160'],
            'subject' => ['required', 'string', 'max:180'],
            'message' => ['required', 'string', 'max:2500'],
        ]);

        $inquiry = ContactInquiry::create([
            ...$validated,
            'status' => 'unread',
        ]);

        return response()->json([
            'message' => 'Thank you for contacting Vatican Boreholes and Solar System. Our team will respond shortly.',
            'inquiry_id' => $inquiry->id,
        ], 201);
    }
}
