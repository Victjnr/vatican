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
        // 1. Seed Admin Users (Testing email + Official Flyer email)
        User::updateOrCreate(
            ['email' => 'victorgomwe14@gmail.com'],
            [
                'name' => 'Victor Gomwe (Testing Admin)',
                'role' => 'admin',
                'phone' => '+263 771 412 826',
                'password' => Hash::make(env('ADMIN_PASSWORD', 'Vatican@2026!')),
            ]
        );

        User::updateOrCreate(
            ['email' => env('ADMIN_EMAIL', 'vaticanboreholes@gmail.com')],
            [
                'name' => 'Vatican Operations Admin',
                'role' => 'admin',
                'phone' => '+263 775 162 495',
                'password' => Hash::make(env('ADMIN_PASSWORD', 'Vatican@2026!')),
            ]
        );

        // 2. Seed Company Settings (Temporary testing contacts; flyer originals preserved in comments)
        // Flyer originals to restore before go-live:
        // phone_primary: '+263 775 162 495', phone_secondary: '+263 719 162 495', whatsapp_number: '263775162495', email: 'vaticanboreholes@gmail.com'
        $settings = [
            ['key' => 'company_name', 'value' => 'Vatican Boreholes and Solar System', 'group' => 'brand'],
            ['key' => 'short_name', 'value' => 'VATICAN', 'group' => 'brand'],
            ['key' => 'tagline', 'value' => 'Clean Water And Reliable Power Solutions', 'group' => 'brand'],
            ['key' => 'solar_motto', 'value' => 'Save Energy, Reduce Costs & Stay Powered 24/7', 'group' => 'brand'],
            ['key' => 'quality_promise', 'value' => 'Guaranteed Depth, Clean Water and Professional Services!', 'group' => 'brand'],
            ['key' => 'payment_policy', 'value' => 'Fix and Supply — Payment is Done on Site', 'group' => 'policy'],
            ['key' => 'coverage_badge', 'value' => 'We Supply Everywhere in Zimbabwe', 'group' => 'brand'],
            ['key' => 'phone_primary', 'value' => '+263 771 412 826', 'group' => 'contact'],
            ['key' => 'phone_secondary', 'value' => '', 'group' => 'contact'],
            ['key' => 'whatsapp_number', 'value' => '263771412826', 'group' => 'contact'],
            ['key' => 'email', 'value' => 'victorgomwe14@gmail.com', 'group' => 'contact'],
            ['key' => 'address', 'value' => 'Londas Business Centre, Chihota, Zimbabwe', 'group' => 'contact'],
            ['key' => 'working_hours', 'value' => 'Mon – Sat: 07:00 – 18:00 | Emergency Support 24/7', 'group' => 'contact'],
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

        // 3. Seed All 11 Core Services (6 Borehole + 5 Solar from Banner)
        $services = [
            // BOREHOLE DRILLING SERVICES
            [
                'category' => 'borehole',
                'title' => 'Geophysical Surveys',
                'slug' => 'geophysical-surveys',
                'short_description' => 'Precision hydrogeological siting using electronic groundwater detectors to locate high-yield fractures before drilling.',
                'full_description' => 'Before bringing a rig on site, our hydrogeological specialists conduct multi-point electronic groundwater and resistivity surveys to map underground rock fractures, aquifer depth, and optimal drilling coordinates anywhere in Zimbabwe.',
                'icon_key' => 'radar',
                'features' => [
                    'Electronic underground aquifer & fracture detection',
                    'Recommended drilling depth & expected yield report',
                    'Primary and backup pegging points marked on site',
                    'Nationwide site visits across all 10 Zimbabwe provinces',
                ],
                'starting_price_usd' => 150,
                'price_unit' => 'per site survey',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'category' => 'borehole',
                'title' => 'Borehole Drilling & Casing',
                'slug' => 'borehole-drilling-casing',
                'short_description' => 'Heavy-duty rotary air & mud drilling with Class 9/10 uPVC or steel casing, gravel pack, and guaranteed depth.',
                'full_description' => 'Our modern high-pressure drilling rigs penetrate hard granite, basalt, and collapsible overburden cleanly. Every borehole is fully lined with heavy-duty blue uPVC or steel casing, screened water entry zones, washed river gravel pack, and a concrete sanitary surface seal.',
                'icon_key' => 'drill',
                'features' => [
                    'Guaranteed target depth & transparent metre-by-metre logging',
                    'Heavy-wall Class 9/10 non-toxic blue uPVC & steel casing',
                    'Filter gravel packing & concrete sanitary wellhead apron',
                    'Fix and Supply — Payment is Done on Site',
                ],
                'starting_price_usd' => 1250,
                'price_unit' => 'standard 40m package',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'category' => 'borehole',
                'title' => 'Pump Installation',
                'slug' => 'pump-installation',
                'short_description' => 'Professional sizing and installation of AC electric, solar DC/AC hybrid, and manual bush pumps.',
                'full_description' => 'We supply and fit stainless-steel submersible borehole pumps matched accurately to your borehole depth, static water level, and daily water demand—complete with HDPE drop pipes, safety steel cable, dry-run protection, and intelligent control boxes.',
                'icon_key' => 'pump',
                'features' => [
                    'Stainless-steel AC, Solar DC & Hybrid AC/DC submersible pumps',
                    'High-pressure HDPE poly pipes, baseplate & safety suspension cable',
                    'Dry-run, over-voltage & surge protection control panels',
                    'Tested water flow commissioning right on site',
                ],
                'starting_price_usd' => 420,
                'price_unit' => 'supply & install',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 3,
            ],
            [
                'category' => 'borehole',
                'title' => 'Borehole Flushing & Maintenance',
                'slug' => 'borehole-flushing-maintenance',
                'short_description' => 'High-pressure air compressor flushing, silt removal, pump retrieval, and borehole yield rehabilitation.',
                'full_description' => 'Restore low-yielding, silted, or muddy boreholes to peak clarity and flow. We deploy high-CFM air compressors to flush sediment buildup, inspect casing integrity, retrieve stuck pumps, and service worn electrical cables and fittings.',
                'icon_key' => 'wrench',
                'features' => [
                    'High-pressure air-lift silt, mud & sand flushing',
                    'Stuck submersible pump fishing & cable replacement',
                    'Yield recovery testing & static water level re-measurement',
                    'Preventive annual borehole health maintenance',
                ],
                'starting_price_usd' => 250,
                'price_unit' => 'per flushing job',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 4,
            ],
            [
                'category' => 'borehole',
                'title' => 'Water Testing Analysis',
                'slug' => 'water-testing-analysis',
                'short_description' => 'Comprehensive physical, chemical, and microbiological water quality analysis for safe drinking & farming.',
                'full_description' => 'Ensure your groundwater meets WHO and Zimbabwean potable water standards. We collect sterile borehole samples for laboratory analysis covering pH, hardness, iron, fluorides, nitrates, TDS, and bacterial safety—and design custom filtration if required.',
                'icon_key' => 'flask',
                'features' => [
                    'Physical, chemical (pH, TDS, iron, hardness) & bacterial lab analysis',
                    'Certified water potability report for domestic & agricultural use',
                    'UV sterilization, water softener & sediment filter sizing',
                    'Fast sample collection & clear actionable recommendations',
                ],
                'starting_price_usd' => 120,
                'price_unit' => 'full lab panel',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 5,
            ],
            [
                'category' => 'borehole',
                'title' => 'Tank Installation',
                'slug' => 'tank-installation',
                'short_description' => '2,500L to 10,000L UV-stabilized water tanks on engineered steel stands with float switches & booster pumps.',
                'full_description' => 'Enjoy reliable gravity-fed or pressurized running water throughout your home, plot, school, or farm. We fabricate heavy-duty 4m–6m structural steel tank stands, cast reinforced concrete footings, mount UV-stabilized tanks, and plumb automatic float controls.',
                'icon_key' => 'tank',
                'features' => [
                    '2,500L, 5,000L & 10,000L heavy-duty UV-stabilized water tanks',
                    'Fabricated 3m, 4.5m & 6m steel stands on concrete foundations',
                    'Automatic tank float switch & pressure booster pump plumbing',
                    'Clean trenching & household mains connection',
                ],
                'starting_price_usd' => 780,
                'price_unit' => 'tank + stand setup',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 6,
            ],

            // SOLAR SYSTEM INSTALLATION SERVICES
            [
                'category' => 'solar',
                'title' => 'Solar Pumping Systems',
                'slug' => 'solar-pumping-systems',
                'short_description' => 'Zero-fuel, zero-ZESA solar borehole water pumping kits engineered for farms, irrigation, and homesteads.',
                'full_description' => 'Pump thousands of litres of clean groundwater every sunny day with zero electricity bills or generator fuel costs. We supply MPPT solar pump controllers, Tier-1 monocrystalline solar panels on galvanized theft-resistant frames, and high-head DC/AC hybrid submersible pumps.',
                'icon_key' => 'solar-pump',
                'features' => [
                    'High-efficiency DC & AC/DC hybrid solar submersible pumps',
                    'Galvanized elevated anti-theft solar array mounting structures',
                    'MPPT smart controller with tank-full & dry-well sensors',
                    'Ideal for drip irrigation, livestock watering & domestic tanks',
                ],
                'starting_price_usd' => 950,
                'price_unit' => 'complete solar pump kit',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 7,
            ],
            [
                'category' => 'solar',
                'title' => 'Home & Office Solar Solutions',
                'slug' => 'home-office-solar-solutions',
                'short_description' => 'Turnkey 3kVA to 15kVA+ hybrid solar systems powering lights, fridges, boreholes, computers, and appliances.',
                'full_description' => 'Eliminate power cuts permanently at home or at the office. Our certified solar electricians design and install neat, code-compliant hybrid solar PV systems pairing Tier-1 monocrystalline panels, pure sine-wave smart inverters, and long-life LiFePO4 lithium batteries.',
                'icon_key' => 'home-solar',
                'features' => [
                    '3.5kVA, 5kVA, 8kVA & 12kVA+ pure sine-wave hybrid systems',
                    'Tier-1 monocrystalline panels & 6000+ cycle LiFePO4 batteries',
                    'Full AC/DC protection boxes, surge arrestors & dedicated earthing',
                    'Capable of running your borehole pump, fridges, TV & Wi-Fi 24/7',
                ],
                'starting_price_usd' => 1450,
                'price_unit' => 'complete 3.5kVA system',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 8,
            ],
            [
                'category' => 'solar',
                'title' => 'Backup Power Systems',
                'slug' => 'backup-power-systems',
                'short_description' => 'Instant-switchover inverter & lithium battery backup units for uninterrupted power during ZESA outages.',
                'full_description' => 'Need dependable backup power ready to expand with solar panels now or later? Our automatic-changeover inverter and lithium battery backup systems switch in under 10 milliseconds so routers, POS terminals, computers, security systems, and lights never blink.',
                'icon_key' => 'battery',
                'features' => [
                    'Sub-10ms UPS-grade automatic changeover during grid outages',
                    'Wall-mounted & rack-mounted 24V / 48V LiFePO4 battery banks',
                    'DB board essential/non-essential load splitting by pros',
                    'Solar-ready architecture for easy panel expansion anytime',
                ],
                'starting_price_usd' => 980,
                'price_unit' => 'inverter + lithium backup',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 9,
            ],
            [
                'category' => 'solar',
                'title' => 'Solar Street Lights',
                'slug' => 'solar-street-lights',
                'short_description' => 'Commercial-grade dusk-to-dawn LED solar street lights & floodlights for driveways, yards, schools, and business centres.',
                'full_description' => 'Keep compounds, business centres, farms, and residential roads brightly illuminated all night without trenching underground power cables. We supply and erect heavy-duty galvanized poles with IP66 weatherproof high-lumen solar LED street lights and motion sensors.',
                'icon_key' => 'streetlight',
                'features' => [
                    'All-in-one & split-panel high-lumen IP66 LED solar street lights',
                    'Automatic dusk-to-dawn photocell & radar motion dimming',
                    'Galvanized steel poles, concrete bases & wall/pole brackets',
                    '2–3 nights rainy/cloudy autonomy with LiFePO4 cells',
                ],
                'starting_price_usd' => 140,
                'price_unit' => 'per installed light',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 10,
            ],
            [
                'category' => 'solar',
                'title' => 'System Maintenance & Repair',
                'slug' => 'system-maintenance-repair',
                'short_description' => 'Diagnostics, inverter repairs, battery upgrades, panel cleaning, and protection rewiring to keep you powered 24/7.',
                'full_description' => 'Is your existing solar system tripping, under-charging, or losing battery capacity prematurely? Our technicians audit wiring, reprogram inverter charge curves, replace blown surge protection, clean dusty rooftop arrays, and upgrade aging lead-acid banks to lithium.',
                'icon_key' => 'maintenance',
                'features' => [
                    'Inverter fault diagnostics, firmware & battery profile tuning',
                    'Lead-acid/gel to LiFePO4 lithium battery bank upgrades',
                    'Rooftop panel washing, loose MC4 re-crimping & thermal check',
                    'Earthing, lightning surge arrestor & breaker safety retrofits',
                ],
                'starting_price_usd' => 85,
                'price_unit' => 'diagnostic & service call',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 11,
            ],
        ];

        foreach ($services as $service) {
            Service::updateOrCreate(['slug' => $service['slug']], $service);
        }

        // 4. Seed Interactive Cost Estimator Packages
        $packages = [
            [
                'category' => 'borehole',
                'code' => 'std-borehole-drilling',
                'name' => 'Standard Homestead Borehole Drilling & Casing',
                'subtitle' => 'Ideal for residential stands & plots (40m base depth, adjustable up to 120m)',
                'base_price_usd' => 1250,
                'per_meter_rate_usd' => 30,
                'default_depth_meters' => 45,
                'min_depth_meters' => 40,
                'max_depth_meters' => 120,
                'system_capacity_label' => 'Class 9/10 Blue uPVC Casing + Gravel Pack',
                'included_items' => [
                    'Rig mobilization & high-pressure rotary drilling (first 40m in base)',
                    'Class 9/10 heavy-wall blue uPVC solid & slotted casing',
                    'Washed river gravel pack & concrete sanitary surface seal',
                    'Initial air-lift borehole cleaning & yield check',
                ],
                'optional_addons' => [
                    ['id' => 'survey', 'label' => 'Geophysical Groundwater Siting Survey', 'price_usd' => 150],
                    ['id' => 'ac_pump', 'label' => '0.75HP Submersible AC Pump + Pipes & Control Box', 'price_usd' => 450],
                    ['id' => 'solar_pump_addon', 'label' => 'Solar DC Submersible Pump + 3x Solar Panels & Frame', 'price_usd' => 950],
                    ['id' => 'tank_5000', 'label' => '5,000L Water Tank + 4m Steel Stand & Float Switch', 'price_usd' => 880],
                    ['id' => 'water_test', 'label' => 'Certified Lab Water Quality Testing Analysis', 'price_usd' => 120],
                ],
                'badge_text' => 'Fix & Supply — Pay On Site',
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'category' => 'borehole',
                'code' => 'deep-agricultural-borehole',
                'name' => 'Deep Farm & Commercial Borehole Package',
                'subtitle' => 'Engineered for farms, schools & high-demand irrigation (60m base depth, adjustable to 150m)',
                'base_price_usd' => 1850,
                'per_meter_rate_usd' => 32,
                'default_depth_meters' => 70,
                'min_depth_meters' => 60,
                'max_depth_meters' => 150,
                'system_capacity_label' => 'Heavy-Duty Casing + High-Yield Aquifer Development',
                'included_items' => [
                    'Heavy-duty deep rock drilling (first 60m included in base)',
                    'Reinforced overburden steel collar + Class 10 uPVC casing',
                    'Extended air-compressor flushing & step yield assessment',
                    'Concrete wellhead slab & lockable steel borehole cap',
                ],
                'optional_addons' => [
                    ['id' => 'survey', 'label' => 'Multi-Point Hydrogeological Geophysical Survey', 'price_usd' => 180],
                    ['id' => 'high_head_solar_pump', 'label' => '1.5HP Hybrid AC/DC Solar Pump + 6x 450W Panels', 'price_usd' => 1450],
                    ['id' => 'tank_10000', 'label' => '10,000L Water Tank + Heavy-Duty 4.5m Steel Stand', 'price_usd' => 1480],
                    ['id' => 'water_test', 'label' => 'Full Irrigation & Potable Lab Water Analysis', 'price_usd' => 140],
                ],
                'badge_text' => 'Guaranteed Depth',
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'category' => 'solar',
                'code' => 'solar-pumping-turnkey',
                'name' => 'Dedicated Solar Borehole Pumping System',
                'subtitle' => 'Convert an existing or new borehole to 100% free solar water pumping',
                'base_price_usd' => 980,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '1HP DC/Hybrid Submersible Pump + 4x 450W Tier-1 Panels',
                'included_items' => [
                    'Stainless-steel DC solar submersible borehole pump & MPPT controller',
                    '4x 450W monocrystalline solar panels with MC4 waterproof cabling',
                    'HDPE 32mm poly drop pipe, safety rope & borehole baseplate',
                    'Dry-run well sensors, float switch & full on-site installation',
                ],
                'optional_addons' => [
                    ['id' => 'anti_theft_stand', 'label' => 'Elevated Galvanized Anti-Theft Solar Pole Frame', 'price_usd' => 260],
                    ['id' => 'tank_5000', 'label' => '5,000L Tank + 4m Steel Stand + Booster Pump', 'price_usd' => 1050],
                    ['id' => 'hybrid_ac_dc', 'label' => 'Upgrade to Hybrid AC/DC Pump (Solar by day + Grid/Gen backup)', 'price_usd' => 280],
                ],
                'badge_text' => 'Zero ZESA / Zero Fuel',
                'is_active' => true,
                'sort_order' => 3,
            ],
            [
                'category' => 'solar',
                'code' => 'home-solar-3-5kva',
                'name' => '3.5kVA Home Essential Hybrid Solar System',
                'subtitle' => 'Powers lights, double-door fridge, deep freezer, TV, Wi-Fi, laptops & security lights 24/7',
                'base_price_usd' => 1450,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '3.5kVA Hybrid Inverter + 2.56kWh/5.12kWh LiFePO4 + 4x 450W Panels',
                'included_items' => [
                    '3.5kVA Pure Sine-Wave MPPT Hybrid Solar Inverter',
                    '24V 100Ah (2.56kWh) Wall-Mount LiFePO4 Lithium Battery',
                    '4x 450W Tier-1 Monocrystalline Solar Panels + Roof Mounting Kit',
                    'AC/DC Protection Box, Surge Arrestors, Changeover & Full Installation',
                ],
                'optional_addons' => [
                    ['id' => 'double_battery', 'label' => 'Upgrade Battery Storage to 5.12kWh LiFePO4', 'price_usd' => 450],
                    ['id' => 'extra_panels_2', 'label' => 'Add 2 Extra 450W Solar Panels for Faster Cloudy Charging', 'price_usd' => 260],
                    ['id' => 'streetlights_2', 'label' => 'Add 2x High-Lumen Outdoor Solar Security Street Lights', 'price_usd' => 260],
                ],
                'badge_text' => 'Best Value Home Kit',
                'is_active' => true,
                'sort_order' => 4,
            ],
            [
                'category' => 'solar',
                'code' => 'executive-solar-5kva',
                'name' => '5kVA Executive Home & Office Solar System',
                'subtitle' => 'Runs full home/office loads INCLUDING a 0.75HP–1HP borehole pump, fridges, entertainment & workstations',
                'base_price_usd' => 2350,
                'per_meter_rate_usd' => null,
                'default_depth_meters' => null,
                'min_depth_meters' => null,
                'max_depth_meters' => null,
                'system_capacity_label' => '5kVA 48V Hybrid Inverter + 5.12kWh LiFePO4 + 6x 550W Panels',
                'included_items' => [
                    '5kVA / 48V Smart Hybrid Inverter with Wi-Fi App Monitoring',
                    '48V 100Ah (5.12kWh) 6000-Cycle LiFePO4 Lithium Battery',
                    '6x 550W Tier-1 Monocrystalline Half-Cut Solar Panels + Rails',
                    'Complete Protection DB, Copper Earth Spike, Changeover & Commissioning',
                ],
                'optional_addons' => [
                    ['id' => 'extra_5kwh', 'label' => 'Add Second 5.12kWh Lithium Battery (10.24kWh Total)', 'price_usd' => 980],
                    ['id' => 'extra_panels_2_550', 'label' => 'Add 2 Extra 550W Panels (4.4kWp Total Array)', 'price_usd' => 310],
                    ['id' => 'streetlights_4', 'label' => 'Add 4x Perimeter Solar Street Lights Installed', 'price_usd' => 500],
                ],
                'badge_text' => 'Most Popular 24/7 Power',
                'is_active' => true,
                'sort_order' => 5,
            ],
            [
                'category' => 'combo',
                'code' => 'turnkey-water-and-solar-homestead',
                'name' => 'All-In-One Borehole + Solar Pump + 5,000L Tank Turnkey',
                'subtitle' => 'Complete water independence from geophysical survey to flowing solar-pumped tap water',
                'base_price_usd' => 2950,
                'per_meter_rate_usd' => 30,
                'default_depth_meters' => 45,
                'min_depth_meters' => 40,
                'max_depth_meters' => 120,
                'system_capacity_label' => 'Siting + Drilling (40m base) + Solar Submersible Pump + 5,000L Tank & Stand',
                'included_items' => [
                    'Geophysical groundwater siting survey & borehole drilling (40m base)',
                    'Full Class 9/10 blue uPVC casing, gravel pack & sanitary wellhead',
                    'Solar DC submersible pump + solar panel array & galvanized frame',
                    '5,000L UV-stabilized water tank on 4m steel stand with float switch',
                ],
                'optional_addons' => [
                    ['id' => 'booster_pump', 'label' => 'Automatic Household Pressure Booster Pump + Cover', 'price_usd' => 240],
                    ['id' => 'water_test', 'label' => 'Laboratory Potable Water Quality Analysis', 'price_usd' => 120],
                    ['id' => 'home_solar_bundle', 'label' => 'Bundle 5kVA Home Hybrid Solar System (Save $200)', 'price_usd' => 2150],
                ],
                'badge_text' => 'Complete Turnkey Solution',
                'is_active' => true,
                'sort_order' => 6,
            ],
        ];

        foreach ($packages as $pkg) {
            EstimatorPackage::updateOrCreate(['code' => $pkg['code']], $pkg);
        }

        // 5. Seed Completed Projects Across Zimbabwe
        $projects = [
            [
                'title' => '60m Homestead Borehole & Solar Submersible Pump System',
                'slug' => 'chihota-homestead-borehole-solar-pump',
                'category' => 'solar_pumping',
                'location' => 'Chihota Rural Homestead',
                'province' => 'Mashonaland East',
                'client_type' => 'Residential',
                'depth_meters' => 60,
                'yield_lph' => 3800,
                'solar_capacity' => '1.0HP DC Solar Pump + 4x 450W Panels',
                'summary' => 'Geophysical siting, 60m rotary rock drilling with Class 10 blue uPVC casing, and direct solar pumping into an elevated 5,000L tank supplying house and market garden.',
                'challenge_and_solution' => 'Hard granite formation encountered at 22m; penetrated cleanly to fractures at 48m and 56m delivering 3,800 L/hr crystal-clear water with on-site completion.',
                'image_url' => '/images/solar-pumping.jpg',
                'completed_date' => '2026-11-18',
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => '75m High-Yield Agricultural Borehole Drilling & Casing',
                'slug' => 'marondera-horticulture-borehole-drilling',
                'category' => 'borehole',
                'location' => 'Marondera A2 Plot',
                'province' => 'Mashonaland East',
                'client_type' => 'Agricultural / Farm',
                'depth_meters' => 75,
                'yield_lph' => 6500,
                'solar_capacity' => '2.0HP Hybrid AC/DC Submersible Pump',
                'summary' => 'Full hydrogeological survey, 75m deep borehole drilling, heavy-wall casing, gravel packing, and 4-hour air-lift flushing for drip-irrigated horticulture.',
                'challenge_and_solution' => 'Collapsible upper sandy clay stabilized with steel temporary casing and permanent Class 10 uPVC lining, yielding 6,500 L/hr continuous flow.',
                'image_url' => '/images/borehole-drilling.jpg',
                'completed_date' => '2026-10-29',
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => '5kVA Hybrid Solar & 10.24kWh Lithium Backup Installation',
                'slug' => 'ruwa-executive-home-5kva-solar',
                'category' => 'home_solar',
                'location' => 'Ruwa, Damofalls',
                'province' => 'Harare',
                'client_type' => 'Residential',
                'depth_meters' => null,
                'yield_lph' => null,
                'solar_capacity' => '5kVA Hybrid + 10.24kWh LiFePO4 + 8x 550W Panels',
                'summary' => 'Neat rooftop 4.4kWp monocrystalline array paired with a 5kVA smart hybrid inverter and dual 5.12kWh lithium batteries powering the entire home and existing 0.75HP borehole pump.',
                'challenge_and_solution' => 'Split essential household circuits and borehole pump soft-start control so the family runs 100% off-grid day and night.',
                'image_url' => '/images/home-office-solar.jpg',
                'completed_date' => '2026-11-05',
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Turnkey School Borehole, Water Testing & 10,000L Tank Stand',
                'slug' => 'norton-school-borehole-tank-installation',
                'category' => 'tank_installation',
                'location' => 'Norton Peri-Urban',
                'province' => 'Mashonaland West',
                'client_type' => 'School / Institution',
                'depth_meters' => 55,
                'yield_lph' => 4500,
                'solar_capacity' => '1.5HP Solar Pump + 10,000L Elevated Tank',
                'summary' => 'Complete clean water infrastructure for 600+ pupils: 55m cased borehole, certified microbiological lab water testing, 6m fabricated steel stand, 10,000L tank, and tap standpipes.',
                'challenge_and_solution' => 'Completed drilling, tank stand erection, and lab potability clearance during a 5-day mid-term break with zero disruption to classes.',
                'image_url' => '/images/hero-rig-solar.jpg',
                'completed_date' => '2026-09-21',
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Borehole Flushing, Rehabilitation & Solar Street Lighting',
                'slug' => 'gweru-agro-plot-flushing-and-streetlights',
                'category' => 'borehole',
                'location' => 'Daylesford, Gweru',
                'province' => 'Midlands',
                'client_type' => 'Commercial / Office',
                'depth_meters' => 68,
                'yield_lph' => 3400,
                'solar_capacity' => '8x 300W IP66 LED Solar Street Lights',
                'summary' => 'Rehabilitated an 8-year-old silted borehole using high-pressure compressor flushing, installed a new stainless-steel pump, and erected 8 perimeter solar street lights.',
                'challenge_and_solution' => 'Cleared 11 metres of compacted silt at the bottom of the borehole, restoring yield from trickle flow back to 3,400 L/hr.',
                'image_url' => '/images/borehole-drilling.jpg',
                'completed_date' => '2026-08-14',
                'is_featured' => false,
                'is_published' => true,
            ],
            [
                'title' => '10kVA Office Backup Solar System & Perimeter Lighting',
                'slug' => 'bindura-commercial-office-10kva-solar',
                'category' => 'home_solar',
                'location' => 'Bindura Town Centre',
                'province' => 'Mashonaland Central',
                'client_type' => 'Commercial / Office',
                'depth_meters' => null,
                'yield_lph' => null,
                'solar_capacity' => '10kVA Parallel Hybrid + 15.3kWh LiFePO4 + 14x 550W Panels',
                'summary' => 'Commercial solar power plant eliminating diesel generator costs for a busy agro-supply office, cold-room display, and CCTV/server room.',
                'challenge_and_solution' => 'Reduced monthly diesel expenditure by over $450/month while delivering silent 24/7 uninterrupted power.',
                'image_url' => '/images/home-office-solar.jpg',
                'completed_date' => '2026-10-08',
                'is_featured' => false,
                'is_published' => true,
            ],
        ];

        foreach ($projects as $project) {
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
                'quote' => 'Vatican surveyed our plot, drilled to 60 metres, and mounted our solar pump and 5,000L tank within 3 days. What impressed us most was their honesty—fix and supply with payment done right on site after seeing clean water gushing out!',
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'client_name' => 'Mrs. Rumbidzai Chikwanda',
                'client_role' => 'Homeowner',
                'location' => 'Ruwa, Harare',
                'service_category' => 'solar',
                'rating' => 5,
                'quote' => 'Since Vatican installed our 5kVA hybrid solar system, we have completely forgotten about ZESA power cuts. Even our borehole pump, deep freezer, and Wi-Fi run smoothly day and night. Very neat cabling and professional electricians.',
                'is_published' => true,
                'sort_order' => 2,
            ],
            [
                'client_name' => 'Eng. Farai Mutasa',
                'client_role' => 'Horticulture Farmer',
                'location' => 'Marondera',
                'service_category' => 'borehole',
                'rating' => 5,
                'quote' => 'Their geophysical siting hit a high-yield fracture at 58m after we had struggled with seasonal wells for years. Guaranteed depth, genuine heavy-duty blue casing, and quick turnaround as promised.',
                'is_published' => true,
                'sort_order' => 3,
            ],
            [
                'client_name' => 'Headmaster S. Ndlovu',
                'client_role' => 'School Development Committee',
                'location' => 'Norton, Mashonaland West',
                'service_category' => 'both',
                'rating' => 5,
                'quote' => 'From free site consultation to drilling, lab water testing, and erecting our 10,000-litre tank stand, Vatican Boreholes delivered exceptional quality at an affordable price for our school.',
                'is_published' => true,
                'sort_order' => 4,
            ],
        ];

        foreach ($testimonials as $index => $item) {
            Testimonial::updateOrCreate(
                ['client_name' => $item['client_name'], 'location' => $item['location']],
                $item
            );
        }

        // 7. Seed Realistic Sample Quote Requests & Inquiries for Admin Dashboard Demo (only if empty)
        if (QuoteRequest::count() === 0) {
            QuoteRequest::create([
                'reference_code' => 'VAT-2026-1042',
                'customer_name' => 'Tafadzwa Nyoni',
                'phone' => '+263 772 845 119',
                'whatsapp_number' => '+263 772 845 119',
                'email' => 'tnyoni@gmail.com',
                'province' => 'Harare',
                'town_or_area' => 'Hatcliffe Extension',
                'property_type' => 'residential',
                'service_category' => 'both',
                'selected_services' => ['Geophysical Surveys', 'Borehole Drilling & Casing', 'Solar Pumping Systems', 'Tank Installation'],
                'preferred_visit_date' => now()->addDays(3)->toDateString(),
                'request_free_consultation' => true,
                'estimated_depth_meters' => 50,
                'solar_preference' => '1HP Solar Submersible Pump + 5,000L Tank',
                'estimated_total_usd' => 3250,
                'notes' => 'Looking for free site consultation first on Saturday morning. Corner residential stand with easy truck access.',
                'payment_acknowledgment' => true,
                'status' => 'new',
            ]);

            QuoteRequest::create([
                'reference_code' => 'VAT-2026-1038',
                'customer_name' => 'KudzaiChirwa Agro Enterprises',
                'phone' => '+263 714 390 220',
                'whatsapp_number' => '+263 774 390 220',
                'email' => 'projects@chirwaagro.co.zw',
                'province' => 'Mashonaland East',
                'town_or_area' => 'Beatrice / Chihota Border',
                'property_type' => 'farm_plot',
                'service_category' => 'borehole',
                'selected_services' => ['Geophysical Surveys', 'Borehole Drilling & Casing', 'Water Testing Analysis'],
                'preferred_visit_date' => now()->addDays(1)->toDateString(),
                'request_free_consultation' => true,
                'estimated_depth_meters' => 75,
                'estimated_total_usd' => 2650,
                'notes' => '2-hectare market gardening plot. Need siting + 75m borehole for drip irrigation.',
                'payment_acknowledgment' => true,
                'status' => 'site_visit_scheduled',
                'scheduled_visit_at' => now()->addDays(1)->setTime(10, 0),
                'quoted_amount_usd' => 2580,
                'admin_notes' => 'Surveyor Munya scheduled for 10:00 AM site inspection.',
            ]);

            QuoteRequest::create([
                'reference_code' => 'VAT-2026-1029',
                'customer_name' => 'Dr. Patience Sibanda',
                'phone' => '+263 778 901 445',
                'whatsapp_number' => '+263 778 901 445',
                'email' => 'psibanda@cliniccare.co.zw',
                'province' => 'Midlands',
                'town_or_area' => 'Gweru CBD',
                'property_type' => 'commercial',
                'service_category' => 'solar',
                'selected_services' => ['Home & Office Solar Solutions', 'Backup Power Systems', 'Solar Street Lights'],
                'preferred_visit_date' => now()->subDays(2)->toDateString(),
                'request_free_consultation' => true,
                'solar_preference' => '5kVA Hybrid + 10kWh Lithium + 4 Solar Street Lights',
                'estimated_total_usd' => 3830,
                'notes' => 'Private medical clinic needing 24/7 vaccine fridge and lighting backup.',
                'payment_acknowledgment' => true,
                'status' => 'quoted',
                'quoted_amount_usd' => 3750,
                'admin_notes' => 'Formal invoice quotation sent via WhatsApp & Email. Client confirming installation date.',
            ]);
        }

        if (ContactInquiry::count() === 0) {
            ContactInquiry::create([
                'name' => 'Blessing Makoni',
                'phone' => '+263 773 512 808',
                'email' => 'bmakoni@yahoo.com',
                'subject' => 'Borehole Flushing in Marondera',
                'message' => 'Good day Vatican team, our 50m borehole drilled 6 years ago is now pumping muddy water with reduced pressure. How soon can your compressor team come to Marondera?',
                'status' => 'unread',
            ]);
        }
    }
}
