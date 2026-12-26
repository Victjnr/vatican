<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\QuoteRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminQuoteController extends Controller
{
    private const VALID_STATUSES = [
        'new',
        'contacted',
        'site_visit_scheduled',
        'quoted',
        'approved',
        'completed',
        'cancelled',
    ];

    public function index(Request $request): JsonResponse
    {
        $query = QuoteRequest::query();

        if ($request->filled('status') && $request->string('status')->toString() !== 'all') {
            $query->where('status', $request->string('status')->toString());
        }

        if ($request->filled('service_category') && $request->string('service_category')->toString() !== 'all') {
            $query->where('service_category', $request->string('service_category')->toString());
        }

        if ($request->filled('province') && $request->string('province')->toString() !== 'all') {
            $query->where('province', $request->string('province')->toString());
        }

        if ($request->filled('search')) {
            $term = '%'.$request->string('search')->trim().'%';
            $query->where(function ($sub) use ($term) {
                $sub->where('reference_code', 'like', $term)
                    ->orWhere('customer_name', 'like', $term)
                    ->orWhere('phone', 'like', $term)
                    ->orWhere('town_or_area', 'like', $term)
                    ->orWhere('email', 'like', $term);
            });
        }

        $quotes = $query->orderByDesc('created_at')->orderByDesc('id')->get();

        return response()->json([
            'data' => $quotes,
        ]);
    }

    public function show(QuoteRequest $quote): JsonResponse
    {
        return response()->json([
            'data' => $quote,
        ]);
    }

    public function update(Request $request, QuoteRequest $quote): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['sometimes', 'string', 'in:'.implode(',', self::VALID_STATUSES)],
            'quoted_amount_usd' => ['nullable', 'numeric', 'min:0', 'max:500000'],
            'scheduled_visit_at' => ['nullable', 'date'],
            'estimated_depth_meters' => ['nullable', 'integer', 'min:10', 'max:300'],
            'admin_notes' => ['nullable', 'string', 'max:4000'],
        ]);

        $quote->update($validated);

        return response()->json([
            'message' => "Quote {$quote->reference_code} updated successfully.",
            'data' => $quote->fresh(),
        ]);
    }

    public function destroy(QuoteRequest $quote): JsonResponse
    {
        $ref = $quote->reference_code;
        $quote->delete();

        return response()->json([
            'message' => "Quote {$ref} deleted.",
        ]);
    }
}
