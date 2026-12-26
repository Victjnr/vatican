<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactInquiry;
use App\Models\Project;
use App\Models\QuoteRequest;
use App\Models\Service;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class AdminDashboardController extends Controller
{
    public function overview(): JsonResponse
    {
        $totalQuotes = QuoteRequest::count();
        $newQuotes = QuoteRequest::where('status', 'new')->count();
        $scheduledVisits = QuoteRequest::where('status', 'site_visit_scheduled')->count();
        $quotedOrApproved = QuoteRequest::whereIn('status', ['quoted', 'approved'])->count();
        $completedQuotes = QuoteRequest::where('status', 'completed')->count();
        $unreadInquiries = ContactInquiry::where('status', 'unread')->count();

        $estimatedPipeline = (float) QuoteRequest::whereNotIn('status', ['cancelled'])
            ->sum('estimated_total_usd');
        $quotedPipeline = (float) QuoteRequest::whereNotIn('status', ['cancelled'])
            ->sum('quoted_amount_usd');
        $approvedValue = (float) QuoteRequest::whereIn('status', ['approved', 'completed'])
            ->sum(DB::raw('COALESCE(quoted_amount_usd, estimated_total_usd, 0)'));

        $byCategory = QuoteRequest::query()
            ->select('service_category', DB::raw('COUNT(*) as total'))
            ->groupBy('service_category')
            ->pluck('total', 'service_category');

        $byStatus = QuoteRequest::query()
            ->select('status', DB::raw('COUNT(*) as total'))
            ->groupBy('status')
            ->pluck('total', 'status');

        $topProvinces = QuoteRequest::query()
            ->select('province', DB::raw('COUNT(*) as total'))
            ->groupBy('province')
            ->orderByDesc('total')
            ->limit(5)
            ->get();

        return response()->json([
            'counts' => [
                'total_quotes' => $totalQuotes,
                'new_quotes' => $newQuotes,
                'scheduled_visits' => $scheduledVisits,
                'quoted_or_approved' => $quotedOrApproved,
                'completed_quotes' => $completedQuotes,
                'unread_inquiries' => $unreadInquiries,
                'total_services' => Service::count(),
                'total_projects' => Project::count(),
                'total_testimonials' => Testimonial::count(),
            ],
            'pipeline' => [
                'estimated_pipeline_usd' => round($estimatedPipeline, 2),
                'quoted_pipeline_usd' => round($quotedPipeline, 2),
                'approved_value_usd' => round($approvedValue, 2),
            ],
            'by_category' => [
                'borehole' => (int) ($byCategory['borehole'] ?? 0),
                'solar' => (int) ($byCategory['solar'] ?? 0),
                'both' => (int) ($byCategory['both'] ?? 0),
            ],
            'by_status' => $byStatus,
            'top_provinces' => $topProvinces,
            'recent_quotes' => QuoteRequest::latest()->limit(6)->get(),
            'recent_inquiries' => ContactInquiry::latest()->limit(5)->get(),
        ]);
    }
}
