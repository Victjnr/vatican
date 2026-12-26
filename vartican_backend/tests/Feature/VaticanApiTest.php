<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class VaticanApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_public_bootstrap_returns_vatican_services_packages_projects_and_settings(): void
    {
        $response = $this->getJson('/api/v1/bootstrap');

        $response->assertOk()
            ->assertJsonPath('settings.company_name', 'Vatican Boreholes and Solar System')
            ->assertJsonPath('settings.payment_policy', 'Fix and Supply — Payment is Done on Site')
            ->assertJsonPath('settings.phone_primary', '+263 775 162 495')
            ->assertJsonCount(11, 'services')
            ->assertJsonCount(6, 'estimator_packages')
            ->assertJsonCount(10, 'provinces');
    }

    public function test_customer_can_submit_quote_request_and_track_by_reference_code(): void
    {
        $create = $this->postJson('/api/v1/quotes', [
            'customer_name' => 'Simbarashe Dube',
            'phone' => '+263 774 123 987',
            'whatsapp_number' => '+263 774 123 987',
            'email' => 'sdube@example.co.zw',
            'province' => 'Mashonaland East',
            'town_or_area' => 'Londas, Chihota',
            'property_type' => 'farm_plot',
            'service_category' => 'both',
            'selected_services' => ['Geophysical Surveys', 'Borehole Drilling & Casing', 'Solar Pumping Systems'],
            'preferred_visit_date' => '2026-12-30',
            'request_free_consultation' => true,
            'estimated_depth_meters' => 60,
            'estimated_total_usd' => 3550,
            'estimator_snapshot' => [
                'package_name' => 'All-In-One Borehole + Solar Pump + 5,000L Tank Turnkey',
                'depth_meters' => 60,
                'addons' => ['Certified Lab Water Quality Testing Analysis'],
            ],
            'payment_acknowledgment' => true,
            'notes' => 'Ready for site visit this week.',
        ]);

        $create->assertCreated()
            ->assertJsonStructure(['message', 'reference_code', 'quote', 'whatsapp_url']);

        $refCode = $create->json('reference_code');
        $this->assertStringStartsWith('VAT-', $refCode);
        $this->assertStringContainsString('wa.me/263775162495', $create->json('whatsapp_url'));

        // Track with matching last-4 phone digits
        $track = $this->getJson("/api/v1/quotes/track/{$refCode}?phone_last4=3987");
        $track->assertOk()
            ->assertJsonPath('reference_code', $refCode)
            ->assertJsonPath('status', 'new')
            ->assertJsonPath('town_or_area', 'Londas, Chihota');

        // Reject mismatched last-4 phone digits
        $mismatch = $this->getJson("/api/v1/quotes/track/{$refCode}?phone_last4=0000");
        $mismatch->assertStatus(403);
    }

    public function test_customer_can_submit_contact_inquiry(): void
    {
        $res = $this->postJson('/api/v1/inquiries', [
            'name' => 'Chipo Mhlanga',
            'phone' => '+263 719 555 210',
            'email' => 'chipo@example.com',
            'subject' => '5kVA Home Solar Quote',
            'message' => 'Please advise availability for installation in Ruwa next week.',
        ]);

        $res->assertCreated()
            ->assertJsonStructure(['message', 'inquiry_id']);
    }

    public function test_admin_can_authenticate_manage_quotes_content_and_logout(): void
    {
        // Unauthenticated requests to admin endpoints must return 401
        $this->getJson('/api/v1/admin/overview')->assertStatus(401);

        // Wrong password fails with 401
        $this->postJson('/api/v1/auth/login', [
            'email' => 'vaticanboreholes@gmail.com',
            'password' => 'wrong-password',
        ])->assertStatus(401);

        // Valid login issues Bearer token
        $login = $this->postJson('/api/v1/auth/login', [
            'email' => 'vaticanboreholes@gmail.com',
            'password' => 'Vatican@2026!',
        ]);

        $login->assertOk()->assertJsonStructure(['token', 'user']);
        $token = $login->json('token');

        // Overview works with Bearer token
        $overview = $this->withHeader('Authorization', "Bearer {$token}")
            ->getJson('/api/v1/admin/overview');

        $overview->assertOk()
            ->assertJsonPath('counts.total_services', 11)
            ->assertJsonStructure(['counts', 'pipeline', 'by_category', 'recent_quotes']);

        // Update a seeded quote status & quoted USD amount
        $quotesList = $this->withHeader('Authorization', "Bearer {$token}")
            ->getJson('/api/v1/admin/quotes')
            ->assertOk();

        $firstQuoteId = $quotesList->json('data.0.id');

        $this->withHeader('Authorization', "Bearer {$token}")
            ->patchJson("/api/v1/admin/quotes/{$firstQuoteId}", [
                'status' => 'quoted',
                'quoted_amount_usd' => 3190,
                'admin_notes' => 'Site surveyed, good fracture at 52m.',
            ])
            ->assertOk()
            ->assertJsonPath('data.status', 'quoted')
            ->assertJsonPath('data.quoted_amount_usd', 3190);

        // Create a new portfolio project via Admin API
        $this->withHeader('Authorization', "Bearer {$token}")
            ->postJson('/api/v1/admin/projects', [
                'title' => '80m Commercial Farm Borehole in Mazowe',
                'category' => 'borehole',
                'location' => 'Mazowe Citrus Belt',
                'province' => 'Mashonaland Central',
                'client_type' => 'Agricultural / Farm',
                'depth_meters' => 80,
                'yield_lph' => 7200,
                'summary' => 'High-yield commercial irrigation borehole with steel casing collar.',
                'is_featured' => true,
                'is_published' => true,
            ])
            ->assertCreated()
            ->assertJsonPath('data.province', 'Mashonaland Central');

        // Logout revokes token
        $this->withHeader('Authorization', "Bearer {$token}")
            ->postJson('/api/v1/auth/logout')
            ->assertOk();

        // Subsequent use of revoked token fails with 401
        $this->withHeader('Authorization', "Bearer {$token}")
            ->getJson('/api/v1/admin/overview')
            ->assertStatus(401);
    }
}
