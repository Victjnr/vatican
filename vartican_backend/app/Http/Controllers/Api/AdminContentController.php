<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CompanySetting;
use App\Models\ContactInquiry;
use App\Models\EstimatorPackage;
use App\Models\Project;
use App\Models\Service;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class AdminContentController extends Controller
{
    // -------------------------------------------------------------------------
    // CONTACT INQUIRIES
    // -------------------------------------------------------------------------
    public function inquiriesIndex(Request $request): JsonResponse
    {
        $query = ContactInquiry::query();
        if ($request->filled('status') && $request->string('status')->toString() !== 'all') {
            $query->where('status', $request->string('status')->toString());
        }

        return response()->json([
            'data' => $query->orderByDesc('created_at')->get(),
        ]);
    }

    public function inquiriesUpdate(Request $request, ContactInquiry $inquiry): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['sometimes', 'string', 'in:unread,read,replied'],
            'admin_notes' => ['nullable', 'string', 'max:2000'],
        ]);

        $inquiry->update($validated);

        return response()->json([
            'message' => 'Inquiry updated.',
            'data' => $inquiry->fresh(),
        ]);
    }

    public function inquiriesDestroy(ContactInquiry $inquiry): JsonResponse
    {
        $inquiry->delete();

        return response()->json(['message' => 'Inquiry deleted.']);
    }

    // -------------------------------------------------------------------------
    // SERVICES CRUD
    // -------------------------------------------------------------------------
    public function servicesIndex(): JsonResponse
    {
        return response()->json([
            'data' => Service::orderBy('category')->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function servicesStore(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['required', 'string', 'in:borehole,solar'],
            'title' => ['required', 'string', 'max:160'],
            'short_description' => ['required', 'string', 'max:280'],
            'full_description' => ['required', 'string', 'max:4000'],
            'icon_key' => ['nullable', 'string', 'max:64'],
            'features' => ['nullable', 'array'],
            'features.*' => ['string', 'max:220'],
            'starting_price_usd' => ['nullable', 'numeric', 'min:0'],
            'price_unit' => ['nullable', 'string', 'max:64'],
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $slug = $this->uniqueSlug(Service::class, $validated['title']);

        $service = Service::create([
            ...$validated,
            'slug' => $slug,
            'icon_key' => $validated['icon_key'] ?? ($validated['category'] === 'borehole' ? 'drill' : 'home-solar'),
            'sort_order' => $validated['sort_order'] ?? (Service::max('sort_order') + 1),
        ]);

        return response()->json([
            'message' => 'Service created successfully.',
            'data' => $service,
        ], 201);
    }

    public function servicesUpdate(Request $request, Service $service): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['sometimes', 'string', 'in:borehole,solar'],
            'title' => ['sometimes', 'string', 'max:160'],
            'short_description' => ['sometimes', 'string', 'max:280'],
            'full_description' => ['sometimes', 'string', 'max:4000'],
            'icon_key' => ['nullable', 'string', 'max:64'],
            'features' => ['nullable', 'array'],
            'features.*' => ['string', 'max:220'],
            'starting_price_usd' => ['nullable', 'numeric', 'min:0'],
            'price_unit' => ['nullable', 'string', 'max:64'],
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $service->update($validated);

        return response()->json([
            'message' => 'Service updated successfully.',
            'data' => $service->fresh(),
        ]);
    }

    public function servicesDestroy(Service $service): JsonResponse
    {
        $service->delete();

        return response()->json(['message' => 'Service deleted.']);
    }

    // -------------------------------------------------------------------------
    // ESTIMATOR PACKAGES CRUD (with cPanel-safe direct uploads/packages storage)
    // -------------------------------------------------------------------------
    public function packagesIndex(): JsonResponse
    {
        return response()->json([
            'data' => EstimatorPackage::orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function packagesStore(Request $request): JsonResponse
    {
        $this->normalizePackageMultipartPayload($request);

        $validated = $request->validate([
            'category' => ['required', 'string', 'in:borehole,solar,combo'],
            'code' => ['nullable', 'string', 'max:120', 'unique:estimator_packages,code'],
            'name' => ['required', 'string', 'max:180'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'base_price_usd' => ['required', 'numeric', 'min:0'],
            'per_meter_rate_usd' => ['nullable', 'numeric', 'min:0'],
            'default_depth_meters' => ['nullable', 'integer', 'min:20', 'max:300'],
            'min_depth_meters' => ['nullable', 'integer', 'min:20', 'max:300'],
            'max_depth_meters' => ['nullable', 'integer', 'min:20', 'max:300'],
            'system_capacity_label' => ['nullable', 'string', 'max:160'],
            'included_items' => ['nullable', 'array'],
            'included_items.*' => ['string', 'max:220'],
            'optional_addons' => ['nullable', 'array'],
            'badge_text' => ['nullable', 'string', 'max:100'],
            'is_active' => ['nullable'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $imageUrl = null;
        if ($request->hasFile('image')) {
            $imageUrl = $this->storePublicUpload($request->file('image'), 'packages');
        }
        unset($validated['image']);

        $code = ! empty($validated['code'])
            ? $validated['code']
            : $this->uniqueSlug(EstimatorPackage::class, $validated['name'], 'code');

        $pkg = EstimatorPackage::create([
            ...$validated,
            'code' => $code,
            'image_url' => $imageUrl,
            'is_active' => filter_var($request->input('is_active', true), FILTER_VALIDATE_BOOLEAN),
            'sort_order' => isset($validated['sort_order'])
                ? (int) $validated['sort_order']
                : ((int) EstimatorPackage::max('sort_order') + 1),
        ]);

        return response()->json([
            'message' => 'Estimator package created.',
            'data' => $pkg,
        ], 201);
    }

    public function packagesUpdate(Request $request, EstimatorPackage $package): JsonResponse
    {
        $this->normalizePackageMultipartPayload($request);

        $validated = $request->validate([
            'category' => ['sometimes', 'string', 'in:borehole,solar,combo'],
            'code' => ['sometimes', 'string', 'max:120', Rule::unique('estimator_packages', 'code')->ignore($package->id)],
            'name' => ['sometimes', 'string', 'max:180'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'remove_image' => ['nullable'],
            'base_price_usd' => ['sometimes', 'numeric', 'min:0'],
            'per_meter_rate_usd' => ['nullable', 'numeric', 'min:0'],
            'default_depth_meters' => ['nullable', 'integer', 'min:20', 'max:300'],
            'min_depth_meters' => ['nullable', 'integer', 'min:20', 'max:300'],
            'max_depth_meters' => ['nullable', 'integer', 'min:20', 'max:300'],
            'system_capacity_label' => ['nullable', 'string', 'max:160'],
            'included_items' => ['nullable', 'array'],
            'included_items.*' => ['string', 'max:220'],
            'optional_addons' => ['nullable', 'array'],
            'badge_text' => ['nullable', 'string', 'max:100'],
            'is_active' => ['nullable'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        if (filter_var($request->input('remove_image', false), FILTER_VALIDATE_BOOLEAN)) {
            $validated['image_url'] = null;
        }

        if ($request->hasFile('image')) {
            $validated['image_url'] = $this->storePublicUpload($request->file('image'), 'packages');
        }

        unset($validated['image'], $validated['remove_image']);

        if ($request->has('is_active')) {
            $validated['is_active'] = filter_var($request->input('is_active'), FILTER_VALIDATE_BOOLEAN);
        }

        $package->update($validated);

        return response()->json([
            'message' => 'Estimator package updated.',
            'data' => $package->fresh(),
        ]);
    }

    private function normalizePackageMultipartPayload(Request $request): void
    {
        // Decode JSON-encoded arrays when submitted via multipart FormData
        foreach (['included_items', 'optional_addons'] as $jsonField) {
            $raw = $request->input($jsonField);
            if (is_string($raw)) {
                $decoded = json_decode($raw, true);
                $request->merge([
                    $jsonField => is_array($decoded) ? $decoded : [],
                ]);
            }
        }

        // Convert empty strings on nullable numeric/string fields in FormData to null
        foreach ([
            'subtitle',
            'per_meter_rate_usd',
            'default_depth_meters',
            'min_depth_meters',
            'max_depth_meters',
            'system_capacity_label',
            'badge_text',
            'sort_order',
        ] as $nullableField) {
            if ($request->has($nullableField) && $request->input($nullableField) === '') {
                $request->merge([$nullableField => null]);
            }
        }
    }

    public function packagesDestroy(EstimatorPackage $package): JsonResponse
    {
        $package->delete();

        return response()->json(['message' => 'Estimator package deleted.']);
    }

    // -------------------------------------------------------------------------
    // PORTFOLIO PROJECTS CRUD (with cPanel-safe direct uploads/projects storage)
    // -------------------------------------------------------------------------
    public function projectsIndex(): JsonResponse
    {
        return response()->json([
            'data' => Project::orderByDesc('completed_date')->orderByDesc('id')->get(),
        ]);
    }

    public function projectsStore(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:180'],
            'category' => ['required', 'string', 'in:borehole,solar_pumping,home_solar,tank_installation'],
            'location' => ['required', 'string', 'max:160'],
            'province' => ['required', 'string', 'max:100'],
            'client_type' => ['nullable', 'string', 'max:80'],
            'depth_meters' => ['nullable', 'integer', 'min:10', 'max:300'],
            'yield_lph' => ['nullable', 'integer', 'min:100', 'max:100000'],
            'solar_capacity' => ['nullable', 'string', 'max:120'],
            'summary' => ['required', 'string', 'max:2500'],
            'challenge_and_solution' => ['nullable', 'string', 'max:3000'],
            'image_url' => ['nullable', 'string', 'max:255'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'completed_date' => ['nullable', 'date'],
            'is_featured' => ['nullable'],
            'is_published' => ['nullable'],
        ]);

        $imageUrl = $validated['image_url'] ?? '/images/borehole-drilling.jpg';
        if ($request->hasFile('image')) {
            $imageUrl = $this->storePublicUpload($request->file('image'), 'projects');
        }

        unset($validated['image']);

        $project = Project::create([
            ...$validated,
            'slug' => $this->uniqueSlug(Project::class, $validated['title']),
            'client_type' => $validated['client_type'] ?? 'Residential',
            'image_url' => $imageUrl,
            'is_featured' => filter_var($request->input('is_featured', true), FILTER_VALIDATE_BOOLEAN),
            'is_published' => filter_var($request->input('is_published', true), FILTER_VALIDATE_BOOLEAN),
        ]);

        return response()->json([
            'message' => 'Portfolio project published successfully.',
            'data' => $project,
        ], 201);
    }

    public function projectsUpdate(Request $request, Project $project): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['sometimes', 'string', 'max:180'],
            'category' => ['sometimes', 'string', 'in:borehole,solar_pumping,home_solar,tank_installation'],
            'location' => ['sometimes', 'string', 'max:160'],
            'province' => ['sometimes', 'string', 'max:100'],
            'client_type' => ['nullable', 'string', 'max:80'],
            'depth_meters' => ['nullable', 'integer', 'min:10', 'max:300'],
            'yield_lph' => ['nullable', 'integer', 'min:100', 'max:100000'],
            'solar_capacity' => ['nullable', 'string', 'max:120'],
            'summary' => ['sometimes', 'string', 'max:2500'],
            'challenge_and_solution' => ['nullable', 'string', 'max:3000'],
            'image_url' => ['nullable', 'string', 'max:255'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'completed_date' => ['nullable', 'date'],
            'is_featured' => ['nullable'],
            'is_published' => ['nullable'],
        ]);

        if ($request->hasFile('image')) {
            $validated['image_url'] = $this->storePublicUpload($request->file('image'), 'projects');
        }
        unset($validated['image']);

        if ($request->has('is_featured')) {
            $validated['is_featured'] = filter_var($request->input('is_featured'), FILTER_VALIDATE_BOOLEAN);
        }
        if ($request->has('is_published')) {
            $validated['is_published'] = filter_var($request->input('is_published'), FILTER_VALIDATE_BOOLEAN);
        }

        $project->update($validated);

        return response()->json([
            'message' => 'Portfolio project updated.',
            'data' => $project->fresh(),
        ]);
    }

    public function projectsDestroy(Project $project): JsonResponse
    {
        $project->delete();

        return response()->json(['message' => 'Project deleted.']);
    }

    // -------------------------------------------------------------------------
    // TESTIMONIALS CRUD
    // -------------------------------------------------------------------------
    public function testimonialsIndex(): JsonResponse
    {
        return response()->json([
            'data' => Testimonial::orderBy('sort_order')->orderByDesc('id')->get(),
        ]);
    }

    public function testimonialsStore(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'client_name' => ['required', 'string', 'max:140'],
            'client_role' => ['nullable', 'string', 'max:120'],
            'location' => ['required', 'string', 'max:140'],
            'service_category' => ['required', 'string', 'in:borehole,solar,both'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'quote' => ['required', 'string', 'max:1500'],
            'is_published' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $testimonial = Testimonial::create([
            ...$validated,
            'is_published' => $validated['is_published'] ?? true,
            'sort_order' => $validated['sort_order'] ?? (Testimonial::max('sort_order') + 1),
        ]);

        return response()->json([
            'message' => 'Testimonial added.',
            'data' => $testimonial,
        ], 201);
    }

    public function testimonialsUpdate(Request $request, Testimonial $testimonial): JsonResponse
    {
        $validated = $request->validate([
            'client_name' => ['sometimes', 'string', 'max:140'],
            'client_role' => ['nullable', 'string', 'max:120'],
            'location' => ['sometimes', 'string', 'max:140'],
            'service_category' => ['sometimes', 'string', 'in:borehole,solar,both'],
            'rating' => ['sometimes', 'integer', 'min:1', 'max:5'],
            'quote' => ['sometimes', 'string', 'max:1500'],
            'is_published' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $testimonial->update($validated);

        return response()->json([
            'message' => 'Testimonial updated.',
            'data' => $testimonial->fresh(),
        ]);
    }

    public function testimonialsDestroy(Testimonial $testimonial): JsonResponse
    {
        $testimonial->delete();

        return response()->json(['message' => 'Testimonial deleted.']);
    }

    // -------------------------------------------------------------------------
    // COMPANY SETTINGS
    // -------------------------------------------------------------------------
    public function settingsIndex(): JsonResponse
    {
        return response()->json([
            'data' => CompanySetting::allAsMap(),
        ]);
    }

    public function settingsUpdate(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'settings' => ['required', 'array'],
            'settings.*' => ['nullable', 'string', 'max:1000'],
        ]);

        foreach ($validated['settings'] as $key => $value) {
            if (is_string($key) && preg_match('/^[a-z0-9_]{2,80}$/', $key)) {
                CompanySetting::updateOrCreate(
                    ['key' => $key],
                    ['value' => (string) ($value ?? ''), 'group' => 'general']
                );
            }
        }

        return response()->json([
            'message' => 'Company settings saved.',
            'data' => CompanySetting::allAsMap(),
        ]);
    }

    /**
     * Store uploaded media directly into public_path('uploads/...') so cPanel shared
     * hosting works out-of-the-box even when PHP symlink() is disabled.
     * Supports overriding destination via PUBLIC_WEBROOT_PATH in .env on cPanel.
     */
    private function storePublicUpload(\Illuminate\Http\UploadedFile $file, string $folder): string
    {
        $webRoot = rtrim((string) env('PUBLIC_WEBROOT_PATH', public_path()), '/\\');
        $targetDir = $webRoot.DIRECTORY_SEPARATOR.'uploads'.DIRECTORY_SEPARATOR.$folder;

        if (! is_dir($targetDir)) {
            mkdir($targetDir, 0755, true);
        }

        $extension = strtolower($file->getClientOriginalExtension() ?: 'jpg');
        $filename = now()->format('Ymd_His').'_'.Str::random(10).'.'.$extension;
        $file->move($targetDir, $filename);

        return "/uploads/{$folder}/{$filename}";
    }

    private function uniqueSlug(string $modelClass, string $source, string $column = 'slug'): string
    {
        $base = Str::slug($source) ?: 'item';
        $candidate = substr($base, 0, 140);
        $counter = 2;

        while ($modelClass::where($column, $candidate)->exists()) {
            $candidate = substr($base, 0, 130).'-'.$counter;
            $counter++;
        }

        return $candidate;
    }
}
