<?php

namespace Database\Seeders;

use App\Models\CompanySetting;
use App\Models\ContactInquiry;
use App\Models\EstimatorPackage;
use App\Models\Project;
use App\Models\QuoteRequest;
use App\Models\Service;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Remove temporary testing admin account if present
        User::where('email', 'victorgomwe14@gmail.com')->delete();

        // 1. Seed Official Admin User
        User::updateOrCreate(
            ['email' => env('ADMIN_EMAIL', 'vaticanboreholes@gmail.com')],
            [
                'name' => 'Vatican Operations Admin',
                'role' => 'admin',
                'phone' => '+263 775 162 495',
                'password' => Hash::make(env('ADMIN_PASSWORD', 'Vatican@2026!')),
            ]
        );

        // 2. Seed Official Company Settings (from official Vatican flyers & catalogues)
        $settings = [
            ['key' => 'company_name', 'value' => 'Vatican Drilling and Solar Systems', 'group' => 'brand'],
            ['key' => 'short_name', 'value' => 'VATICAN', 'group' => 'brand'],
            ['key' => 'tagline', 'value' => 'Reliable Water. Reliable Energy. Reliable Service.', 'group' => 'brand'],
            ['key' => 'solar_motto', 'value' => 'Save Energy, Reduce Costs & Stay Powered 24/7', 'group' => 'brand'],
            ['key' => 'quality_promise', 'value' => 'Guaranteed Depth, Clean Water and Professional Services!', 'group' => 'brand'],
            ['key' => 'payment_policy', 'value' => 'Payment on Site — Fix & Supply', 'group' => 'policy'],
            ['key' => 'coverage_badge', 'value' => 'We Supply Everywhere in Zimbabwe', 'group' => 'brand'],
            ['key' => 'phone_primary', 'value' => '+263 775 162 495', 'group' => 'contact'],
            ['key' => 'phone_secondary', 'value' => '+263 719 162 495', 'group' => 'contact'],
            ['key' => 'whatsapp_number', 'value' => '263775162495', 'group' => 'contact'],
            ['key' => 'email', 'value' => 'vaticanboreholes@gmail.com', 'group' => 'contact'],
            ['key' => 'address', 'value' => 'Londas Business Centre, Chihota, Zimbabwe', 'group' => 'contact'],
            ['key' => 'working_hours', 'value' => 'Mon – Sat: 07:00 – 18:00 | After-Sales Support 24/7', 'group' => 'contact'],
            ['key' => 'facebook_url', 'value' => 'https://www.facebook.com', 'group' => 'social'],
            ['key' => 'tiktok_url', 'value' => 'https://www.tiktok.com', 'group' => 'social'],
            ['key' => 'years_experience', 'value' => '5+', 'group' => 'stats'],
            ['key' => 'boreholes_drilled', 'value' => '10+', 'group' => 'stats'],
            ['key' => 'solar_installations', 'value' => '15+', 'group' => 'stats'],
            ['key' => 'provinces_covered', 'value' => '10 / 10', 'group' => 'stats'],
        ];

        foreach ($settings as $setting) {
            CompanySetting::updateOrCreate(['key' => $setting['key']], $setting);
        }

        // 3. Seed Official Services Catalog (Borehole Drilling + Irrigation + Solar Systems & Equipment)
        $services = [
            // BOREHOLE & WATER SERVICES
            [
                'category' => 'borehole',
                'title' => 'Geophysical Surveys',
                'slug' => 'geophysical-surveys',
                'short_description' => 'Hydrogeological groundwater siting to pinpoint high-yield underground fractures and geology before drilling.',
                'full_description' => 'Our specialists conduct electronic groundwater and geological assessments across Zimbabwe to determine optimal drilling coordinates, expected fracture depth, and whether Class 6 or heavy-duty Class 10 casing is required for your ground conditions.',
                'icon_key' => 'radar',
                'features' => [
                    'Electronic underground aquifer & fracture detection',
                    'Geological assessment for Class 6 vs Class 10 casing selection',
                    'Primary and backup drilling points marked on site',
                    'Nationwide surveys across all 10 provinces in Zimbabwe',
                ],
                'starting_price_usd' => null,
                'price_unit' => 'Site assessment quote',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'category' => 'borehole',
                'title' => 'Borehole Drilling & Casing',
                'slug' => 'borehole-drilling-casing',
                'short_description' => 'Rotary rock & overburden drilling lined with genuine 140mm Class 6 (~3.3mm) or heavy-duty Class 10 (~4.4mm) casing.',
                'full_description' => 'We drill reliable residential, farm, and institutional boreholes engineered around your site geology—offering economical Class 6 casing where ground conditions allow and heavy-duty Class 10 casing for demanding ground pressure and long-term structural strength.',
                'icon_key' => 'drill',
                'features' => [
                    'Guaranteed target depth & professional geological logging',
                    '140mm Class 6 (~3.3mm wall) & heavy-duty Class 10 (~4.4mm wall) uPVC casing',
                    'Washed filter gravel packing & concrete sanitary wellhead seal',
                    'Expert guidance — never choose casing by price alone',
                ],
                'starting_price_usd' => null,
                'price_unit' => 'Geology-based site quote',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'category' => 'borehole',
                'title' => 'Pump Installation & Maintenance',
                'slug' => 'pump-installation',
                'short_description' => 'Supply, sizing, and maintenance of solar DC/AC hybrid and electric submersible borehole pumps.',
                'full_description' => 'We supply, install, and service high-efficiency submersible water pumps matched to your borehole depth, yield, and head pressure—complete with HDPE poly pipes, safety suspension cable, dry-run protection, and responsive after-sales support.',
                'icon_key' => 'pump',
                'features' => [
                    'Solar DC, Hybrid AC/DC & electric submersible borehole pumps',
                    'HDPE drop pipes, baseplate, safety rope & waterproof cabling',
                    'Dry-run, over-voltage & surge protection control boxes',
                    'Ongoing pump servicing & responsive after-sales support',
                ],
                'starting_price_usd' => null,
                'price_unit' => 'Supply & install quote',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 3,
            ],
            [
                'category' => 'borehole',
                'title' => 'Irrigation & Drip Irrigation Systems',
                'slug' => 'irrigation-systems',
                'short_description' => 'Farm, plot, and homestead water reticulation, overhead sprinklers, and water-saving drip irrigation setups.',
                'full_description' => 'Turn your borehole and solar pumping investment into year-round crop productivity. We design and plumb drip irrigation lines, horticultural plot reticulation, tank distribution headers, and automated watering zones.',
                'icon_key' => 'tank',
                'features' => [
                    'Water-efficient drip irrigation lines for horticulture & plots',
                    'Borehole-to-tank-to-field pipeline trenching & pressure sizing',
                    'Filtration strainers, valves & zone distribution manifolds',
                    'Solar-powered zero-fuel farm irrigation integration',
                ],
                'starting_price_usd' => null,
                'price_unit' => 'Custom plot/farm quote',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 4,
            ],
            [
                'category' => 'borehole',
                'title' => 'Borehole Flushing & Rehabilitation',
                'slug' => 'borehole-flushing-maintenance',
                'short_description' => 'High-pressure air compressor flushing, silt clearing, pump retrieval, and yield restoration.',
                'full_description' => 'Restore silted, muddy, or low-yielding boreholes back to clean, dependable flow. Our maintenance crew deploys high-pressure air flushing equipment to remove sediment buildup, inspect casing integrity, and recover stuck pumps.',
                'icon_key' => 'wrench',
                'features' => [
                    'High-pressure air-lift silt, mud & sand flushing',
                    'Stuck submersible pump retrieval & cable replacement',
                    'Yield recovery testing & static water level verification',
                    'Preventive borehole health checks & servicing',
                ],
                'starting_price_usd' => null,
                'price_unit' => 'Per maintenance visit',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 5,
            ],
            [
                'category' => 'borehole',
                'title' => 'Tank Stand & Water Testing',
                'slug' => 'tank-installation',
                'short_description' => 'Elevated galvanized steel tank stands (2,500L–10,000L tanks), booster pumps, and potable water quality testing.',
                'full_description' => 'We fabricate sturdy galvanized steel tank stands on concrete footings, mount UV-stabilized water storage tanks with automatic float switches, and arrange physical, chemical, and bacteriological water quality analysis for safe drinking water.',
                'icon_key' => 'flask',
                'features' => [
                    '2,500L, 5,000L & 10,000L tanks on fabricated steel stands',
                    'Automatic float switch & household booster pump plumbing',
                    'Potable drinking water lab analysis & filtration guidance',
                    'Clean trenching & domestic tap connection',
                ],
                'starting_price_usd' => null,
                'price_unit' => 'Tank + stand quote',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 6,
            ],

            // SOLAR SYSTEM & EQUIPMENT SERVICES
            [
                'category' => 'solar',
                'title' => 'Home & Business Solar Systems (1 kVA – 10 kVA)',
                'slug' => 'home-office-solar-solutions',
                'short_description' => 'Grid-tie & off-grid hybrid solar installations from 1 kVA ($650) to 10 kVA ($4,000) using Deye, Sumry, Must & Growatt.',
                'full_description' => 'Power your home, farm, or business with genuine Tier-1 solar hardware. Every package includes Solar Panels (Longi, Jinko, JA Solar, Canadian Solar, Aiko 430W–620W), a Hybrid Inverter (Deye, Sumry, Must, Growatt), Lithium Battery (Deye, Dyness, SVOLT, Pylontech), Mounting Kit, Protection Equipment, and Professional Installation.',
                'icon_key' => 'home-solar',
                'features' => [
                    'Official packages from 1 kVA ($650) up to 10 kVA ($4,000)',
                    'Trusted inverters: Deye, Sumry, Must & Growatt',
                    '430W–620W panels: Longi, Jinko, JA Solar, Canadian Solar & Aiko',
                    '24V & 48V (5.12kWh) lithium batteries: Deye, Dyness, SVOLT, Must, Pylontech & Sumry',
                ],
                'starting_price_usd' => 650,
                'price_unit' => '1 kVA installed package',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 7,
            ],
            [
                'category' => 'solar',
                'title' => 'Solar Water Pumping Systems',
                'slug' => 'solar-pumping-systems',
                'short_description' => 'Ground-mounted & rooftop solar borehole pumping arrays delivering zero-fuel water for farms and homesteads.',
                'full_description' => 'Eliminate generator fuel and ZESA bills for water pumping. We erect heavy-duty galvanized ground-mount or roof solar arrays paired with MPPT pump controllers and stainless-steel solar submersible pumps.',
                'icon_key' => 'solar-pump',
                'features' => [
                    'DC & Hybrid AC/DC solar submersible borehole pumping kits',
                    'Galvanized ground-mounted & roof-mounted solar structures',
                    'MPPT smart controllers with tank-full & dry-well protection',
                    'Built for homesteads, livestock, schools & farm irrigation',
                ],
                'starting_price_usd' => null,
                'price_unit' => 'Sized to borehole depth',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 8,
            ],
            [
                'category' => 'solar',
                'title' => 'Solar Equipment & Accessories Supply',
                'slug' => 'backup-power-systems',
                'short_description' => 'Genuine inverters, 430W–620W panels, 5.12kWh lithium batteries, cables, MC4 connectors, breakers & surge protection.',
                'full_description' => 'We stock and supply genuine solar equipment and balance-of-system accessories from world-leading brands—whether you are expanding an existing array, upgrading to 51.2V 100Ah (5.12kWh) lithium storage, or purchasing protection hardware.',
                'icon_key' => 'battery',
                'features' => [
                    'Deye, Sumry, Must, Growatt inverters & 5.12kWh lithium banks',
                    'Solar cables, MC4 connectors, mounting rails & roof brackets',
                    'DC & AC circuit breakers, surge protection & changeover switches',
                    'Guaranteed genuine products from trusted brands',
                ],
                'starting_price_usd' => null,
                'price_unit' => 'Catalogue equipment pricing',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 9,
            ],
            [
                'category' => 'solar',
                'title' => 'Solar Street & Security Lighting',
                'slug' => 'solar-street-lights',
                'short_description' => 'Weatherproof dusk-to-dawn LED solar street lights and floodlights for compounds, farms, and business centres.',
                'full_description' => 'Keep driveways, homesteads, schools, and business premises brightly lit all night with automatic dusk-to-dawn IP66 LED solar street lights and motion-sensing security floodlights.',
                'icon_key' => 'streetlight',
                'features' => [
                    'High-lumen IP66 weatherproof LED solar street & floodlights',
                    'Automatic dusk-to-dawn sensor & motion dimming',
                    'Pole & wall mounting brackets with professional installation',
                    'Multi-night rainy/cloudy battery autonomy',
                ],
                'starting_price_usd' => null,
                'price_unit' => 'Supply & install quote',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 10,
            ],
            [
                'category' => 'solar',
                'title' => 'Solar Maintenance, Upgrades & After-Sales Support',
                'slug' => 'system-maintenance-repair',
                'short_description' => 'Inverter diagnostics, lithium battery upgrades, protection rewiring, panel cleaning, and dedicated after-sales care.',
                'full_description' => 'Protect your solar investment for the long haul. Our electricians provide system health audits, protection box retrofits (DC/AC breakers, surge arrestors, changeover switches), battery bank expansions, and responsive after-sales support.',
                'icon_key' => 'maintenance',
                'features' => [
                    'Inverter diagnostics, smart monitoring setup & firmware tuning',
                    'Lead-acid to 24V/48V lithium battery bank upgrades',
                    'Surge protection, earthing & changeover switch retrofits',
                    'Dedicated after-sales technical support across Zimbabwe',
                ],
                'starting_price_usd' => null,
                'price_unit' => 'Service & diagnostic call',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 11,
            ],
        ];

        // Clear any stale service slugs and sync exact 11 services
        $validSlugs = array_column($services, 'slug');
        Service::whereNotIn('slug', $validSlugs)->delete();
        foreach ($services as $service) {
            Service::updateOrCreate(['slug' => $service['slug']], $service);
        }

        // 4. Seed Official Solar Installation Quotation Packages (1 kVA to 10 kVA — Exact Client Catalogue Prices!)
        $standardInclusions = [
            'Solar Panels (Tier-1: Longi / Jinko / JA Solar / Canadian Solar / Aiko)',
            'Hybrid Inverter (Deye / Sumry / Must / Growatt)',
            'Lithium Battery Storage (24V / 48V LiFePO4)',
            'Complete Roof Mounting Kit, Rails & Brackets',
            'Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)',
            'Professional Installation & After-Sales Support',
        ];

        $packages = [
            [
                'category' => 'solar',
                'code' => 'solar-pkg-1kva',
                'name' => '1 kVA Solar Installation Package',
                'subtitle' => 'Starter backup & solar lighting kit for essential lights, Wi-Fi, TV, phone/laptop charging & entertainment',
                'base_price_usd' => 650,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '1 kVA Hybrid System • Panels + Lithium Battery + Protection & Install',
                'included_items' => $standardInclusions,
                'optional_addons' => [],
                'badge_text' => 'Starter Package',
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'category' => 'solar',
                'code' => 'solar-pkg-2kva',
                'name' => '2 kVA Solar Installation Package',
                'subtitle' => 'Compact home solar package for lighting, TV, Wi-Fi, laptops, decoder & small efficient appliances',
                'base_price_usd' => 850,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '2 kVA Hybrid System • Panels + Lithium Battery + Protection & Install',
                'included_items' => $standardInclusions,
                'optional_addons' => [],
                'badge_text' => 'Compact Home',
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'category' => 'solar',
                'code' => 'solar-pkg-3kva',
                'name' => '3 kVA Solar Installation Package',
                'subtitle' => 'Reliable home solar system powering lights, upright fridge, TV, Wi-Fi, laptops & security lights',
                'base_price_usd' => 1100,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '3 kVA / 3.5 kVA Class • 4–5 Panels + Lithium Battery + Full Install',
                'included_items' => $standardInclusions,
                'optional_addons' => [],
                'badge_text' => 'Popular Home Starter',
                'is_active' => true,
                'sort_order' => 3,
            ],
            [
                'category' => 'solar',
                'code' => 'solar-pkg-4kva',
                'name' => '4 kVA Solar Installation Package',
                'subtitle' => 'Featured family home package running fridges, deep freezer, lights, entertainment, workstations & light water pumping',
                'base_price_usd' => 1650,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '4 kVA / 4.2 kVA Class • 5–6 × 550W Panels + 1 × 5.12kWh Lithium Battery',
                'included_items' => $standardInclusions,
                'optional_addons' => [],
                'badge_text' => 'Featured Value',
                'is_active' => true,
                'sort_order' => 4,
            ],
            [
                'category' => 'solar',
                'code' => 'solar-pkg-5kva',
                'name' => '5 kVA Solar Installation Package',
                'subtitle' => 'Full home & office hybrid solar system capable of running household appliances plus a submersible borehole pump',
                'base_price_usd' => 1850,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '5 kVA Hybrid • 6–8 × 550W Panels + 1–2 × 5.12kWh Lithium Battery',
                'included_items' => $standardInclusions,
                'optional_addons' => [],
                'badge_text' => 'Best Seller 5 kVA',
                'is_active' => true,
                'sort_order' => 5,
            ],
            [
                'category' => 'solar',
                'code' => 'solar-pkg-6kva',
                'name' => '6 kVA Solar Installation Package',
                'subtitle' => 'High-capacity residential & small business package for multiple fridges/freezers, borehole pump & office loads',
                'base_price_usd' => 2150,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '6 kVA / 6.2 kVA Class • 8–10 × 550W Panels + 2 × 5.12kWh Lithium Batteries',
                'included_items' => $standardInclusions,
                'optional_addons' => [],
                'badge_text' => 'Heavy-Duty Home',
                'is_active' => true,
                'sort_order' => 6,
            ],
            [
                'category' => 'solar',
                'code' => 'solar-pkg-7kva',
                'name' => '7 kVA Solar Installation Package',
                'subtitle' => 'Expanded off-grid & hybrid power capacity for large homesteads, clinics, lodges & agro-plots',
                'base_price_usd' => 2650,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '7 kVA Hybrid System • High-Output Array + Dual Lithium Storage + Full Install',
                'included_items' => $standardInclusions,
                'optional_addons' => [],
                'badge_text' => 'Large Homestead',
                'is_active' => true,
                'sort_order' => 7,
            ],
            [
                'category' => 'solar',
                'code' => 'solar-pkg-8kva',
                'name' => '8 kVA Solar Installation Package',
                'subtitle' => 'Executive residence, farm & commercial solar plant running heavy pumps, refrigeration, security & office equipment',
                'base_price_usd' => 3100,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '8 kVA Hybrid • 10–12 × 550W Panels + 2–3 × 5.12kWh Lithium Batteries',
                'included_items' => $standardInclusions,
                'optional_addons' => [],
                'badge_text' => 'Executive / Commercial',
                'is_active' => true,
                'sort_order' => 8,
            ],
            [
                'category' => 'solar',
                'code' => 'solar-pkg-9kva',
                'name' => '9 kVA Solar Installation Package',
                'subtitle' => 'High-demand commercial, institutional & agricultural hybrid solar power solution for continuous 24/7 operation',
                'base_price_usd' => 3600,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '9 kVA Hybrid System • Commercial Array + Multi-Battery Bank + Full Install',
                'included_items' => $standardInclusions,
                'optional_addons' => [],
                'badge_text' => 'Commercial Grade',
                'is_active' => true,
                'sort_order' => 9,
            ],
            [
                'category' => 'solar',
                'code' => 'solar-pkg-10kva',
                'name' => '10 kVA Solar Installation Package',
                'subtitle' => 'Flagship 10 kVA power system for estates, offices, schools, farms & commercial operations seeking full energy independence',
                'base_price_usd' => 4000,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '10 kVA Flagship • 12–14 × 550W Panels + 3–4 × 5.12kWh Lithium Batteries',
                'included_items' => $standardInclusions,
                'optional_addons' => [],
                'badge_text' => 'Flagship 10 kVA',
                'is_active' => true,
                'sort_order' => 10,
            ],
            [
                'category' => 'borehole',
                'code' => 'borehole-class-6-drilling',
                'name' => 'Class 6 Borehole Drilling (140 mm Casing)',
                'subtitle' => 'First 40 metres at $850, plus $23 per extra metre (economical option where stable ground conditions allow)',
                'base_price_usd' => 850,
                'per_meter_rate_usd' => 23,
                'default_depth_meters' => 40,
                'min_depth_meters' => 40,
                'max_depth_meters' => 120,
                'system_capacity_label' => '140 mm Class 6 Casing (approx. 3.3 mm wall) • First 40m Covered',
                'included_items' => [
                    'Borehole drilling and 140 mm Class 6 casing for first 40 metres ($850)',
                    'Extra drilling depth beyond 40m charged at $23 per metre',
                    'Double casing charged separately ($23 per metre) if required by geology',
                    'Optional Geological Borehole Survey available at $80',
                    'Quotation valid for 14 days • Payment on site before commencement of drilling works',
                ],
                'optional_addons' => [],
                'badge_text' => 'Class 6 Drilling',
                'is_active' => true,
                'sort_order' => 11,
            ],
            [
                'category' => 'borehole',
                'code' => 'borehole-class-10-drilling',
                'name' => 'Class 10 Heavy-Duty Borehole Drilling (140 mm Casing)',
                'subtitle' => 'First 40 metres at $1,150, plus $28 per extra metre (thicker 4.4 mm wall for demanding ground pressure)',
                'base_price_usd' => 1150,
                'per_meter_rate_usd' => 28,
                'default_depth_meters' => 40,
                'min_depth_meters' => 40,
                'max_depth_meters' => 150,
                'system_capacity_label' => '140 mm Class 10 Heavy-Duty Casing (approx. 4.4 mm wall) • First 40m Covered',
                'included_items' => [
                    'Borehole drilling and heavy-duty 140 mm Class 10 casing for first 40 metres ($1,150)',
                    'Extra drilling depth beyond 40m charged at $28 per metre',
                    'Double casing charged separately ($28 per metre) if required by geology',
                    'Optional Geological Borehole Survey available at $80',
                    'Quotation valid for 14 days • Payment on site before commencement of drilling works',
                ],
                'optional_addons' => [],
                'badge_text' => 'Heavy-Duty Class 10',
                'is_active' => true,
                'sort_order' => 12,
            ],
        ];

        $validCodes = array_column($packages, 'code');
        EstimatorPackage::whereNotIn('code', $validCodes)->delete();
        foreach ($packages as $pkg) {
            $existing = EstimatorPackage::where('code', $pkg['code'])->first();
            if ($existing && $existing->image_url) {
                $pkg['image_url'] = $existing->image_url;
            }
            EstimatorPackage::updateOrCreate(['code' => $pkg['code']], $pkg);
        }

        // 5. Seed Completed Projects Across Zimbabwe
        $projects = [
            [
                'title' => '60m Homestead Borehole & Ground-Mount Solar Pumping Array',
                'slug' => 'chihota-homestead-borehole-solar-pump',
                'category' => 'solar_pumping',
                'location' => 'Chihota Homestead',
                'province' => 'Mashonaland East',
                'client_type' => 'Residential',
                'depth_meters' => 60,
                'yield_lph' => 3800,
                'solar_capacity' => 'Ground-Mount Solar Array + 5,000L Elevated Tank',
                'summary' => 'Geophysical siting, 60m rotary drilling with heavy-duty Class 10 casing, and direct solar pumping into an elevated green water tank supplying house and drip garden.',
                'challenge_and_solution' => null,
                'image_url' => '/images/solar-pumping.jpg',
                'completed_date' => '2026-11-18',
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => '75m High-Yield Agricultural Borehole & Irrigation Supply',
                'slug' => 'marondera-horticulture-borehole-drilling',
                'category' => 'borehole',
                'location' => 'Marondera Plot',
                'province' => 'Mashonaland East',
                'client_type' => 'Agricultural / Farm',
                'depth_meters' => 75,
                'yield_lph' => 6500,
                'solar_capacity' => 'Class 10 Casing + Submersible Pump',
                'summary' => 'Hydrogeological survey, 75m deep borehole drilling, heavy-wall 140mm Class 10 casing, gravel packing, and air-lift flushing for horticultural irrigation.',
                'challenge_and_solution' => null,
                'image_url' => '/images/borehole-drilling.jpg',
                'completed_date' => '2026-10-29',
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Deye Hybrid Inverter & Dual Sumry Lithium Battery Installation',
                'slug' => 'ruwa-executive-home-5kva-solar',
                'category' => 'home_solar',
                'location' => 'Ruwa, Harare East',
                'province' => 'Harare',
                'client_type' => 'Residential',
                'depth_meters' => null,
                'yield_lph' => null,
                'solar_capacity' => 'Deye Hybrid + Dual Sumry 5.12kWh Lithium + Rooftop Array',
                'summary' => 'Neat tiled-roof monocrystalline solar array paired with a wall-mounted Deye hybrid inverter, dual Sumry lithium batteries, and full AC/DC protection box powering the entire home and borehole pump.',
                'challenge_and_solution' => null,
                'image_url' => '/images/home-office-solar.jpg',
                'completed_date' => '2026-11-05',
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Rooftop Solar & Elevated Steel Tank Stand Water System',
                'slug' => 'norton-school-borehole-tank-installation',
                'category' => 'tank_installation',
                'location' => 'Norton',
                'province' => 'Mashonaland West',
                'client_type' => 'Residential / Homestead',
                'depth_meters' => 55,
                'yield_lph' => 4500,
                'solar_capacity' => '5,000L Elevated Tank Stand + Rooftop Solar',
                'summary' => 'Complete clean water and solar infrastructure combining a 55m cased borehole, fabricated galvanized steel stand with 5,000L tank, and rooftop hybrid solar power.',
                'challenge_and_solution' => null,
                'image_url' => '/images/hero-rig-solar.jpg',
                'completed_date' => '2026-09-21',
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Borehole Flushing, Pump Maintenance & Perimeter Solar Lights',
                'slug' => 'gweru-agro-plot-flushing-and-streetlights',
                'category' => 'borehole',
                'location' => 'Gweru',
                'province' => 'Midlands',
                'client_type' => 'Commercial / Plot',
                'depth_meters' => 68,
                'yield_lph' => 3400,
                'solar_capacity' => 'Submersible Pump Upgrade + LED Solar Lights',
                'summary' => 'Rehabilitated a silted borehole using high-pressure compressor flushing, fitted a new stainless-steel submersible pump with surge protection, and installed outdoor solar lighting.',
                'challenge_and_solution' => null,
                'image_url' => '/images/borehole-drilling.jpg',
                'completed_date' => '2026-08-14',
                'is_featured' => false,
                'is_published' => true,
            ],
            [
                'title' => '10 kVA Commercial Hybrid Solar Plant (14 × 550W Panels)',
                'slug' => 'bindura-commercial-office-10kva-solar',
                'category' => 'home_solar',
                'location' => 'Bindura',
                'province' => 'Mashonaland Central',
                'client_type' => 'Commercial / Office',
                'depth_meters' => null,
                'yield_lph' => null,
                'solar_capacity' => '10 kVA Hybrid + 3 × 5.12kWh Lithium + 14 × 550W Panels',
                'summary' => 'Flagship 10 kVA solar installation delivering silent, uninterrupted 24/7 power for commercial offices, refrigeration, and security systems.',
                'challenge_and_solution' => null,
                'image_url' => '/images/home-office-solar.jpg',
                'completed_date' => '2026-10-08',
                'is_featured' => false,
                'is_published' => true,
            ],
        ];

        foreach ($projects as $project) {
            $existingProject = Project::where('slug', $project['slug'])->first();
            if ($existingProject && $existingProject->image_url && str_starts_with($existingProject->image_url, '/uploads/')) {
                $project['image_url'] = $existingProject->image_url;
            }
            Project::updateOrCreate(['slug' => $project['slug']], $project);
        }

        // 6. Seed Customer Testimonials
        $testimonials = [
            [
                'client_name' => 'Mr. Tendai Moyo',
                'client_role' => 'Homestead & Plot Owner',
                'location' => 'Chihota, Mashonaland East',
                'service_category' => 'both',
                'rating' => 5,
                'quote' => 'Vatican surveyed our plot, advised us honestly on heavy-duty Class 10 casing, drilled to 60 metres, and mounted our solar pump and tank stand cleanly. Payment was done right on site!',
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'client_name' => 'Mrs. Rumbidzai Chikwanda',
                'client_role' => 'Homeowner',
                'location' => 'Ruwa, Harare',
                'service_category' => 'solar',
                'rating' => 5,
                'quote' => 'Our 5 kVA Deye and lithium solar installation from Vatican runs our borehole pump, deep freezer, lights, and Wi-Fi effortlessly. Neat conduit work and great after-sales support.',
                'is_published' => true,
                'sort_order' => 2,
            ],
            [
                'client_name' => 'Eng. Farai Mutasa',
                'client_role' => 'Horticulture Farmer',
                'location' => 'Marondera',
                'service_category' => 'borehole',
                'rating' => 5,
                'quote' => 'Their siting hit a strong fracture at 58m and their irrigation pump setup keeps our drip lines watered all week with zero fuel costs.',
                'is_published' => true,
                'sort_order' => 3,
            ],
            [
                'client_name' => 'Headmaster S. Ndlovu',
                'client_role' => 'School Committee',
                'location' => 'Norton, Mashonaland West',
                'service_category' => 'both',
                'rating' => 5,
                'quote' => 'From site consultation to drilling and erecting our elevated tank stand, Vatican Drilling and Solar Systems delivered reliable water and power at very fair prices.',
                'is_published' => true,
                'sort_order' => 4,
            ],
        ];

        foreach ($testimonials as $item) {
            Testimonial::updateOrCreate(
                ['client_name' => $item['client_name'], 'location' => $item['location']],
                $item
            );
        }

        if (ContactInquiry::count() === 0) {
            ContactInquiry::create([
                'name' => 'Blessing Makoni',
                'phone' => '+263 773 512 808',
                'email' => 'bmakoni@yahoo.com',
                'subject' => '5 kVA Solar Quotation Inquiry',
                'message' => 'Good day Vatican team, I saw your $1,850 5 kVA solar package catalogue and would like to arrange a site assessment in Marondera.',
                'status' => 'unread',
            ]);
        }
    }
}
