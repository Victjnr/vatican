-- ============================================================================
-- Vatican Boreholes and Solar System — cPanel MySQL / MariaDB Full Schema & Seed
-- Import directly in cPanel -> phpMyAdmin -> Import (UTF-8 / utf8mb4)
-- Default Admin Login: vaticanboreholes@gmail.com / Vatican@2026!
-- ============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(191) NOT NULL,
  `role` varchar(32) NOT NULL DEFAULT 'admin',
  `phone` varchar(40) DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `password_reset_tokens` (
  `email` varchar(191) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sessions` (
  `id` varchar(191) NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text,
  `payload` longtext NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cache` (
  `key` varchar(191) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cache_locks` (
  `key` varchar(191) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(191) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(191) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `admin_api_tokens` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `name` varchar(100) NOT NULL DEFAULT 'admin-dashboard',
  `token_hash` varchar(64) NOT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `admin_api_tokens_token_hash_unique` (`token_hash`),
  KEY `admin_api_tokens_user_id_foreign` (`user_id`),
  CONSTRAINT `admin_api_tokens_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `services` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `category` varchar(32) NOT NULL,
  `title` varchar(160) NOT NULL,
  `slug` varchar(160) NOT NULL,
  `short_description` varchar(280) NOT NULL,
  `full_description` text NOT NULL,
  `icon_key` varchar(64) NOT NULL DEFAULT 'drill',
  `features` json DEFAULT NULL,
  `starting_price_usd` decimal(10,2) DEFAULT NULL,
  `price_unit` varchar(64) DEFAULT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT '1',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `sort_order` int unsigned NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `services_slug_unique` (`slug`),
  KEY `services_category_index` (`category`),
  KEY `services_is_active_index` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `estimator_packages` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `category` varchar(32) NOT NULL,
  `code` varchar(120) NOT NULL,
  `name` varchar(180) NOT NULL,
  `subtitle` varchar(255) DEFAULT NULL,
  `base_price_usd` decimal(10,2) NOT NULL DEFAULT '0.00',
  `per_meter_rate_usd` decimal(10,2) DEFAULT NULL,
  `default_depth_meters` int unsigned DEFAULT NULL,
  `min_depth_meters` int unsigned DEFAULT NULL,
  `max_depth_meters` int unsigned DEFAULT NULL,
  `system_capacity_label` varchar(120) DEFAULT NULL,
  `included_items` json DEFAULT NULL,
  `optional_addons` json DEFAULT NULL,
  `badge_text` varchar(100) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `sort_order` int unsigned NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `estimator_packages_code_unique` (`code`),
  KEY `estimator_packages_category_index` (`category`),
  KEY `estimator_packages_is_active_index` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `projects` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(180) NOT NULL,
  `slug` varchar(180) NOT NULL,
  `category` varchar(40) NOT NULL,
  `location` varchar(160) NOT NULL,
  `province` varchar(100) NOT NULL,
  `client_type` varchar(80) NOT NULL DEFAULT 'Residential',
  `depth_meters` int unsigned DEFAULT NULL,
  `yield_lph` int unsigned DEFAULT NULL,
  `solar_capacity` varchar(120) DEFAULT NULL,
  `summary` text NOT NULL,
  `challenge_and_solution` text,
  `image_url` varchar(255) DEFAULT NULL,
  `completed_date` date DEFAULT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT '1',
  `is_published` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `projects_slug_unique` (`slug`),
  KEY `projects_category_index` (`category`),
  KEY `projects_province_index` (`province`),
  KEY `projects_is_published_index` (`is_published`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `testimonials` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `client_name` varchar(140) NOT NULL,
  `client_role` varchar(120) DEFAULT NULL,
  `location` varchar(140) NOT NULL,
  `service_category` varchar(32) NOT NULL DEFAULT 'both',
  `rating` tinyint unsigned NOT NULL DEFAULT '5',
  `quote` text NOT NULL,
  `is_published` tinyint(1) NOT NULL DEFAULT '1',
  `sort_order` int unsigned NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `testimonials_is_published_index` (`is_published`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `quote_requests` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `reference_code` varchar(32) NOT NULL,
  `customer_name` varchar(160) NOT NULL,
  `phone` varchar(40) NOT NULL,
  `whatsapp_number` varchar(40) DEFAULT NULL,
  `email` varchar(160) DEFAULT NULL,
  `province` varchar(100) NOT NULL,
  `town_or_area` varchar(160) NOT NULL,
  `property_type` varchar(40) NOT NULL DEFAULT 'residential',
  `service_category` varchar(32) NOT NULL,
  `selected_services` json DEFAULT NULL,
  `preferred_visit_date` date DEFAULT NULL,
  `request_free_consultation` tinyint(1) NOT NULL DEFAULT '1',
  `estimated_depth_meters` int unsigned DEFAULT NULL,
  `solar_preference` varchar(160) DEFAULT NULL,
  `estimator_snapshot` json DEFAULT NULL,
  `estimated_total_usd` decimal(10,2) DEFAULT NULL,
  `notes` text,
  `payment_acknowledgment` tinyint(1) NOT NULL DEFAULT '1',
  `status` varchar(40) NOT NULL DEFAULT 'new',
  `quoted_amount_usd` decimal(10,2) DEFAULT NULL,
  `scheduled_visit_at` datetime DEFAULT NULL,
  `admin_notes` text,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `quote_requests_reference_code_unique` (`reference_code`),
  KEY `quote_requests_province_index` (`province`),
  KEY `quote_requests_service_category_index` (`service_category`),
  KEY `quote_requests_status_index` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `contact_inquiries` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(160) NOT NULL,
  `phone` varchar(40) NOT NULL,
  `email` varchar(160) DEFAULT NULL,
  `subject` varchar(180) NOT NULL,
  `message` text NOT NULL,
  `status` varchar(32) NOT NULL DEFAULT 'unread',
  `admin_notes` text,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `contact_inquiries_status_index` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `company_settings` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `key` varchar(120) NOT NULL,
  `value` text,
  `group` varchar(64) NOT NULL DEFAULT 'general',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `company_settings_key_unique` (`key`),
  KEY `company_settings_group_index` (`group`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

TRUNCATE TABLE `users`;
INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`, `role`, `phone`) VALUES
(1, 'Vatican Operations Admin', 'vaticanboreholes@gmail.com', NULL, '$2y$12$JoW/bN5ENQMzmXj.PfRaluL4tSZNoIcwxvF.UxzotrBCouT1ClZBq', NULL, '2026-12-26 09:34:50', '2026-12-26 09:34:50', 'admin', '+263 775 162 495');

TRUNCATE TABLE `company_settings`;
INSERT INTO `company_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES
(1, 'company_name', 'Vatican Boreholes and Solar System', 'brand', '2026-12-26 09:34:50', '2026-12-26 09:34:50'),
(2, 'short_name', 'VATICAN', 'brand', '2026-12-26 09:34:50', '2026-12-26 09:34:50'),
(3, 'tagline', 'Clean Water And Reliable Power Solutions', 'brand', '2026-12-26 09:34:50', '2026-12-26 09:34:50'),
(4, 'solar_motto', 'Save Energy, Reduce Costs & Stay Powered 24/7', 'brand', '2026-12-26 09:34:50', '2026-12-26 09:34:50'),
(5, 'quality_promise', 'Guaranteed Depth, Clean Water and Professional Services!', 'brand', '2026-12-26 09:34:50', '2026-12-26 09:34:50'),
(6, 'payment_policy', 'Fix and Supply — Payment is Done on Site', 'policy', '2026-12-26 09:34:50', '2026-12-26 09:34:50'),
(7, 'coverage_badge', 'We Supply Everywhere in Zimbabwe', 'brand', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(8, 'phone_primary', '+263 775 162 495', 'contact', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(9, 'phone_secondary', '+263 719 162 495', 'contact', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(10, 'whatsapp_number', '263775162495', 'contact', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(11, 'email', 'vaticanboreholes@gmail.com', 'contact', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(12, 'address', 'Londas Business Centre, Chihota, Zimbabwe', 'contact', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(13, 'working_hours', 'Mon – Sat: 07:00 – 18:00 | Emergency Support 24/7', 'contact', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(14, 'years_experience', '5+', 'stats', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(15, 'boreholes_drilled', '10+', 'stats', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(16, 'solar_installations', '15+', 'stats', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(17, 'provinces_covered', '10 / 10', 'stats', '2026-12-26 09:34:51', '2026-12-26 09:34:51');

TRUNCATE TABLE `services`;
INSERT INTO `services` (`id`, `category`, `title`, `slug`, `short_description`, `full_description`, `icon_key`, `features`, `starting_price_usd`, `price_unit`, `is_featured`, `is_active`, `sort_order`, `created_at`, `updated_at`) VALUES
(1, 'borehole', 'Geophysical Surveys', 'geophysical-surveys', 'Precision hydrogeological siting using electronic groundwater detectors to locate high-yield fractures before drilling.', 'Before bringing a rig on site, our hydrogeological specialists conduct multi-point electronic groundwater and resistivity surveys to map underground rock fractures, aquifer depth, and optimal drilling coordinates anywhere in Zimbabwe.', 'radar', '["Electronic underground aquifer & fracture detection","Recommended drilling depth & expected yield report","Primary and backup pegging points marked on site","Nationwide site visits across all 10 Zimbabwe provinces"]', 150, 'per site survey', 1, 1, 1, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(2, 'borehole', 'Borehole Drilling & Casing', 'borehole-drilling-casing', 'Heavy-duty rotary air & mud drilling with Class 9/10 uPVC or steel casing, gravel pack, and guaranteed depth.', 'Our modern high-pressure drilling rigs penetrate hard granite, basalt, and collapsible overburden cleanly. Every borehole is fully lined with heavy-duty blue uPVC or steel casing, screened water entry zones, washed river gravel pack, and a concrete sanitary surface seal.', 'drill', '["Guaranteed target depth & transparent metre-by-metre logging","Heavy-wall Class 9\\/10 non-toxic blue uPVC & steel casing","Filter gravel packing & concrete sanitary wellhead apron","Fix and Supply \\u2014 Payment is Done on Site"]', 1250, 'standard 40m package', 1, 1, 2, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(3, 'borehole', 'Pump Installation', 'pump-installation', 'Professional sizing and installation of AC electric, solar DC/AC hybrid, and manual bush pumps.', 'We supply and fit stainless-steel submersible borehole pumps matched accurately to your borehole depth, static water level, and daily water demand—complete with HDPE drop pipes, safety steel cable, dry-run protection, and intelligent control boxes.', 'pump', '["Stainless-steel AC, Solar DC & Hybrid AC\\/DC submersible pumps","High-pressure HDPE poly pipes, baseplate & safety suspension cable","Dry-run, over-voltage & surge protection control panels","Tested water flow commissioning right on site"]', 420, 'supply & install', 1, 1, 3, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(4, 'borehole', 'Borehole Flushing & Maintenance', 'borehole-flushing-maintenance', 'High-pressure air compressor flushing, silt removal, pump retrieval, and borehole yield rehabilitation.', 'Restore low-yielding, silted, or muddy boreholes to peak clarity and flow. We deploy high-CFM air compressors to flush sediment buildup, inspect casing integrity, retrieve stuck pumps, and service worn electrical cables and fittings.', 'wrench', '["High-pressure air-lift silt, mud & sand flushing","Stuck submersible pump fishing & cable replacement","Yield recovery testing & static water level re-measurement","Preventive annual borehole health maintenance"]', 250, 'per flushing job', 1, 1, 4, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(5, 'borehole', 'Water Testing Analysis', 'water-testing-analysis', 'Comprehensive physical, chemical, and microbiological water quality analysis for safe drinking & farming.', 'Ensure your groundwater meets WHO and Zimbabwean potable water standards. We collect sterile borehole samples for laboratory analysis covering pH, hardness, iron, fluorides, nitrates, TDS, and bacterial safety—and design custom filtration if required.', 'flask', '["Physical, chemical (pH, TDS, iron, hardness) & bacterial lab analysis","Certified water potability report for domestic & agricultural use","UV sterilization, water softener & sediment filter sizing","Fast sample collection & clear actionable recommendations"]', 120, 'full lab panel', 1, 1, 5, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(6, 'borehole', 'Tank Installation', 'tank-installation', '2,500L to 10,000L UV-stabilized water tanks on engineered steel stands with float switches & booster pumps.', 'Enjoy reliable gravity-fed or pressurized running water throughout your home, plot, school, or farm. We fabricate heavy-duty 4m–6m structural steel tank stands, cast reinforced concrete footings, mount UV-stabilized tanks, and plumb automatic float controls.', 'tank', '["2,500L, 5,000L & 10,000L heavy-duty UV-stabilized water tanks","Fabricated 3m, 4.5m & 6m steel stands on concrete foundations","Automatic tank float switch & pressure booster pump plumbing","Clean trenching & household mains connection"]', 780, 'tank + stand setup', 1, 1, 6, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(7, 'solar', 'Solar Pumping Systems', 'solar-pumping-systems', 'Zero-fuel, zero-ZESA solar borehole water pumping kits engineered for farms, irrigation, and homesteads.', 'Pump thousands of litres of clean groundwater every sunny day with zero electricity bills or generator fuel costs. We supply MPPT solar pump controllers, Tier-1 monocrystalline solar panels on galvanized theft-resistant frames, and high-head DC/AC hybrid submersible pumps.', 'solar-pump', '["High-efficiency DC & AC\\/DC hybrid solar submersible pumps","Galvanized elevated anti-theft solar array mounting structures","MPPT smart controller with tank-full & dry-well sensors","Ideal for drip irrigation, livestock watering & domestic tanks"]', 950, 'complete solar pump kit', 1, 1, 7, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(8, 'solar', 'Home & Office Solar Solutions', 'home-office-solar-solutions', 'Turnkey 3kVA to 15kVA+ hybrid solar systems powering lights, fridges, boreholes, computers, and appliances.', 'Eliminate power cuts permanently at home or at the office. Our certified solar electricians design and install neat, code-compliant hybrid solar PV systems pairing Tier-1 monocrystalline panels, pure sine-wave smart inverters, and long-life LiFePO4 lithium batteries.', 'home-solar', '["3.5kVA, 5kVA, 8kVA & 12kVA+ pure sine-wave hybrid systems","Tier-1 monocrystalline panels & 6000+ cycle LiFePO4 batteries","Full AC\\/DC protection boxes, surge arrestors & dedicated earthing","Capable of running your borehole pump, fridges, TV & Wi-Fi 24\\/7"]', 1450, 'complete 3.5kVA system', 1, 1, 8, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(9, 'solar', 'Backup Power Systems', 'backup-power-systems', 'Instant-switchover inverter & lithium battery backup units for uninterrupted power during ZESA outages.', 'Need dependable backup power ready to expand with solar panels now or later? Our automatic-changeover inverter and lithium battery backup systems switch in under 10 milliseconds so routers, POS terminals, computers, security systems, and lights never blink.', 'battery', '["Sub-10ms UPS-grade automatic changeover during grid outages","Wall-mounted & rack-mounted 24V \\/ 48V LiFePO4 battery banks","DB board essential\\/non-essential load splitting by pros","Solar-ready architecture for easy panel expansion anytime"]', 980, 'inverter + lithium backup', 1, 1, 9, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(10, 'solar', 'Solar Street Lights', 'solar-street-lights', 'Commercial-grade dusk-to-dawn LED solar street lights & floodlights for driveways, yards, schools, and business centres.', 'Keep compounds, business centres, farms, and residential roads brightly illuminated all night without trenching underground power cables. We supply and erect heavy-duty galvanized poles with IP66 weatherproof high-lumen solar LED street lights and motion sensors.', 'streetlight', '["All-in-one & split-panel high-lumen IP66 LED solar street lights","Automatic dusk-to-dawn photocell & radar motion dimming","Galvanized steel poles, concrete bases & wall\\/pole brackets","2\\u20133 nights rainy\\/cloudy autonomy with LiFePO4 cells"]', 140, 'per installed light', 1, 1, 10, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(11, 'solar', 'System Maintenance & Repair', 'system-maintenance-repair', 'Diagnostics, inverter repairs, battery upgrades, panel cleaning, and protection rewiring to keep you powered 24/7.', 'Is your existing solar system tripping, under-charging, or losing battery capacity prematurely? Our technicians audit wiring, reprogram inverter charge curves, replace blown surge protection, clean dusty rooftop arrays, and upgrade aging lead-acid banks to lithium.', 'maintenance', '["Inverter fault diagnostics, firmware & battery profile tuning","Lead-acid\\/gel to LiFePO4 lithium battery bank upgrades","Rooftop panel washing, loose MC4 re-crimping & thermal check","Earthing, lightning surge arrestor & breaker safety retrofits"]', 85, 'diagnostic & service call', 1, 1, 11, '2026-12-26 09:34:51', '2026-12-26 09:34:51');

TRUNCATE TABLE `estimator_packages`;
INSERT INTO `estimator_packages` (`id`, `category`, `code`, `name`, `subtitle`, `base_price_usd`, `per_meter_rate_usd`, `default_depth_meters`, `min_depth_meters`, `max_depth_meters`, `system_capacity_label`, `included_items`, `optional_addons`, `badge_text`, `is_active`, `sort_order`, `created_at`, `updated_at`) VALUES
(1, 'borehole', 'std-borehole-drilling', 'Standard Homestead Borehole Drilling & Casing', 'Ideal for residential stands & plots (40m base depth, adjustable up to 120m)', 1250, 30, 45, 40, 120, 'Class 9/10 Blue uPVC Casing + Gravel Pack', '["Rig mobilization & high-pressure rotary drilling (first 40m in base)","Class 9\\/10 heavy-wall blue uPVC solid & slotted casing","Washed river gravel pack & concrete sanitary surface seal","Initial air-lift borehole cleaning & yield check"]', '[{"id":"survey","label":"Geophysical Groundwater Siting Survey","price_usd":150},{"id":"ac_pump","label":"0.75HP Submersible AC Pump + Pipes & Control Box","price_usd":450},{"id":"solar_pump_addon","label":"Solar DC Submersible Pump + 3x Solar Panels & Frame","price_usd":950},{"id":"tank_5000","label":"5,000L Water Tank + 4m Steel Stand & Float Switch","price_usd":880},{"id":"water_test","label":"Certified Lab Water Quality Testing Analysis","price_usd":120}]', 'Fix & Supply — Pay On Site', 1, 1, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(2, 'borehole', 'deep-agricultural-borehole', 'Deep Farm & Commercial Borehole Package', 'Engineered for farms, schools & high-demand irrigation (60m base depth, adjustable to 150m)', 1850, 32, 70, 60, 150, 'Heavy-Duty Casing + High-Yield Aquifer Development', '["Heavy-duty deep rock drilling (first 60m included in base)","Reinforced overburden steel collar + Class 10 uPVC casing","Extended air-compressor flushing & step yield assessment","Concrete wellhead slab & lockable steel borehole cap"]', '[{"id":"survey","label":"Multi-Point Hydrogeological Geophysical Survey","price_usd":180},{"id":"high_head_solar_pump","label":"1.5HP Hybrid AC\\/DC Solar Pump + 6x 450W Panels","price_usd":1450},{"id":"tank_10000","label":"10,000L Water Tank + Heavy-Duty 4.5m Steel Stand","price_usd":1480},{"id":"water_test","label":"Full Irrigation & Potable Lab Water Analysis","price_usd":140}]', 'Guaranteed Depth', 1, 2, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(3, 'solar', 'solar-pumping-turnkey', 'Dedicated Solar Borehole Pumping System', 'Convert an existing or new borehole to 100% free solar water pumping', 980, NULL, NULL, NULL, NULL, '1HP DC/Hybrid Submersible Pump + 4x 450W Tier-1 Panels', '["Stainless-steel DC solar submersible borehole pump & MPPT controller","4x 450W monocrystalline solar panels with MC4 waterproof cabling","HDPE 32mm poly drop pipe, safety rope & borehole baseplate","Dry-run well sensors, float switch & full on-site installation"]', '[{"id":"anti_theft_stand","label":"Elevated Galvanized Anti-Theft Solar Pole Frame","price_usd":260},{"id":"tank_5000","label":"5,000L Tank + 4m Steel Stand + Booster Pump","price_usd":1050},{"id":"hybrid_ac_dc","label":"Upgrade to Hybrid AC\\/DC Pump (Solar by day + Grid\\/Gen backup)","price_usd":280}]', 'Zero ZESA / Zero Fuel', 1, 3, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(4, 'solar', 'home-solar-3-5kva', '3.5kVA Home Essential Hybrid Solar System', 'Powers lights, double-door fridge, deep freezer, TV, Wi-Fi, laptops & security lights 24/7', 1450, NULL, NULL, NULL, NULL, '3.5kVA Hybrid Inverter + 2.56kWh/5.12kWh LiFePO4 + 4x 450W Panels', '["3.5kVA Pure Sine-Wave MPPT Hybrid Solar Inverter","24V 100Ah (2.56kWh) Wall-Mount LiFePO4 Lithium Battery","4x 450W Tier-1 Monocrystalline Solar Panels + Roof Mounting Kit","AC\\/DC Protection Box, Surge Arrestors, Changeover & Full Installation"]', '[{"id":"double_battery","label":"Upgrade Battery Storage to 5.12kWh LiFePO4","price_usd":450},{"id":"extra_panels_2","label":"Add 2 Extra 450W Solar Panels for Faster Cloudy Charging","price_usd":260},{"id":"streetlights_2","label":"Add 2x High-Lumen Outdoor Solar Security Street Lights","price_usd":260}]', 'Best Value Home Kit', 1, 4, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(5, 'solar', 'executive-solar-5kva', '5kVA Executive Home & Office Solar System', 'Runs full home/office loads INCLUDING a 0.75HP–1HP borehole pump, fridges, entertainment & workstations', 2350, NULL, NULL, NULL, NULL, '5kVA 48V Hybrid Inverter + 5.12kWh LiFePO4 + 6x 550W Panels', '["5kVA \\/ 48V Smart Hybrid Inverter with Wi-Fi App Monitoring","48V 100Ah (5.12kWh) 6000-Cycle LiFePO4 Lithium Battery","6x 550W Tier-1 Monocrystalline Half-Cut Solar Panels + Rails","Complete Protection DB, Copper Earth Spike, Changeover & Commissioning"]', '[{"id":"extra_5kwh","label":"Add Second 5.12kWh Lithium Battery (10.24kWh Total)","price_usd":980},{"id":"extra_panels_2_550","label":"Add 2 Extra 550W Panels (4.4kWp Total Array)","price_usd":310},{"id":"streetlights_4","label":"Add 4x Perimeter Solar Street Lights Installed","price_usd":500}]', 'Most Popular 24/7 Power', 1, 5, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(6, 'combo', 'turnkey-water-and-solar-homestead', 'All-In-One Borehole + Solar Pump + 5,000L Tank Turnkey', 'Complete water independence from geophysical survey to flowing solar-pumped tap water', 2950, 30, 45, 40, 120, 'Siting + Drilling (40m base) + Solar Submersible Pump + 5,000L Tank & Stand', '["Geophysical groundwater siting survey & borehole drilling (40m base)","Full Class 9\\/10 blue uPVC casing, gravel pack & sanitary wellhead","Solar DC submersible pump + solar panel array & galvanized frame","5,000L UV-stabilized water tank on 4m steel stand with float switch"]', '[{"id":"booster_pump","label":"Automatic Household Pressure Booster Pump + Cover","price_usd":240},{"id":"water_test","label":"Laboratory Potable Water Quality Analysis","price_usd":120},{"id":"home_solar_bundle","label":"Bundle 5kVA Home Hybrid Solar System (Save $200)","price_usd":2150}]', 'Complete Turnkey Solution', 1, 6, '2026-12-26 09:34:51', '2026-12-26 09:34:51');

TRUNCATE TABLE `projects`;
INSERT INTO `projects` (`id`, `title`, `slug`, `category`, `location`, `province`, `client_type`, `depth_meters`, `yield_lph`, `solar_capacity`, `summary`, `challenge_and_solution`, `image_url`, `completed_date`, `is_featured`, `is_published`, `created_at`, `updated_at`) VALUES
(1, '60m Homestead Borehole & Solar Submersible Pump System', 'chihota-homestead-borehole-solar-pump', 'solar_pumping', 'Chihota Rural Homestead', 'Mashonaland East', 'Residential', 60, 3800, '1.0HP DC Solar Pump + 4x 450W Panels', 'Geophysical siting, 60m rotary rock drilling with Class 10 blue uPVC casing, and direct solar pumping into an elevated 5,000L tank supplying house and market garden.', 'Hard granite formation encountered at 22m; penetrated cleanly to fractures at 48m and 56m delivering 3,800 L/hr crystal-clear water with on-site completion.', '/images/solar-pumping.jpg', '2026-11-18', 1, 1, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(2, '75m High-Yield Agricultural Borehole Drilling & Casing', 'marondera-horticulture-borehole-drilling', 'borehole', 'Marondera A2 Plot', 'Mashonaland East', 'Agricultural / Farm', 75, 6500, '2.0HP Hybrid AC/DC Submersible Pump', 'Full hydrogeological survey, 75m deep borehole drilling, heavy-wall casing, gravel packing, and 4-hour air-lift flushing for drip-irrigated horticulture.', 'Collapsible upper sandy clay stabilized with steel temporary casing and permanent Class 10 uPVC lining, yielding 6,500 L/hr continuous flow.', '/images/borehole-drilling.jpg', '2026-10-29', 1, 1, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(3, '5kVA Hybrid Solar & 10.24kWh Lithium Backup Installation', 'ruwa-executive-home-5kva-solar', 'home_solar', 'Ruwa, Damofalls', 'Harare', 'Residential', NULL, NULL, '5kVA Hybrid + 10.24kWh LiFePO4 + 8x 550W Panels', 'Neat rooftop 4.4kWp monocrystalline array paired with a 5kVA smart hybrid inverter and dual 5.12kWh lithium batteries powering the entire home and existing 0.75HP borehole pump.', 'Split essential household circuits and borehole pump soft-start control so the family runs 100% off-grid day and night.', '/images/home-office-solar.jpg', '2026-11-05', 1, 1, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(4, 'Turnkey School Borehole, Water Testing & 10,000L Tank Stand', 'norton-school-borehole-tank-installation', 'tank_installation', 'Norton Peri-Urban', 'Mashonaland West', 'School / Institution', 55, 4500, '1.5HP Solar Pump + 10,000L Elevated Tank', 'Complete clean water infrastructure for 600+ pupils: 55m cased borehole, certified microbiological lab water testing, 6m fabricated steel stand, 10,000L tank, and tap standpipes.', 'Completed drilling, tank stand erection, and lab potability clearance during a 5-day mid-term break with zero disruption to classes.', '/images/hero-rig-solar.jpg', '2026-09-21', 1, 1, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(5, 'Borehole Flushing, Rehabilitation & Solar Street Lighting', 'gweru-agro-plot-flushing-and-streetlights', 'borehole', 'Daylesford, Gweru', 'Midlands', 'Commercial / Office', 68, 3400, '8x 300W IP66 LED Solar Street Lights', 'Rehabilitated an 8-year-old silted borehole using high-pressure compressor flushing, installed a new stainless-steel pump, and erected 8 perimeter solar street lights.', 'Cleared 11 metres of compacted silt at the bottom of the borehole, restoring yield from trickle flow back to 3,400 L/hr.', '/images/borehole-drilling.jpg', '2026-08-14', 0, 1, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(6, '10kVA Office Backup Solar System & Perimeter Lighting', 'bindura-commercial-office-10kva-solar', 'home_solar', 'Bindura Town Centre', 'Mashonaland Central', 'Commercial / Office', NULL, NULL, '10kVA Parallel Hybrid + 15.3kWh LiFePO4 + 14x 550W Panels', 'Commercial solar power plant eliminating diesel generator costs for a busy agro-supply office, cold-room display, and CCTV/server room.', 'Reduced monthly diesel expenditure by over $450/month while delivering silent 24/7 uninterrupted power.', '/images/home-office-solar.jpg', '2026-10-08', 0, 1, '2026-12-26 09:34:51', '2026-12-26 09:34:51');

TRUNCATE TABLE `testimonials`;
INSERT INTO `testimonials` (`id`, `client_name`, `client_role`, `location`, `service_category`, `rating`, `quote`, `is_published`, `sort_order`, `created_at`, `updated_at`) VALUES
(1, 'Mr. Tendai Moyo', 'Homestead & Plot Owner', 'Chihota, Mashonaland East', 'both', 5, 'Vatican surveyed our plot, drilled to 60 metres, and mounted our solar pump and 5,000L tank within 3 days. What impressed us most was their honesty—fix and supply with payment done right on site after seeing clean water gushing out!', 1, 1, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(2, 'Mrs. Rumbidzai Chikwanda', 'Homeowner', 'Ruwa, Harare', 'solar', 5, 'Since Vatican installed our 5kVA hybrid solar system, we have completely forgotten about ZESA power cuts. Even our borehole pump, deep freezer, and Wi-Fi run smoothly day and night. Very neat cabling and professional electricians.', 1, 2, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(3, 'Eng. Farai Mutasa', 'Horticulture Farmer', 'Marondera', 'borehole', 5, 'Their geophysical siting hit a high-yield fracture at 58m after we had struggled with seasonal wells for years. Guaranteed depth, genuine heavy-duty blue casing, and quick turnaround as promised.', 1, 3, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(4, 'Headmaster S. Ndlovu', 'School Development Committee', 'Norton, Mashonaland West', 'both', 5, 'From free site consultation to drilling, lab water testing, and erecting our 10,000-litre tank stand, Vatican Boreholes delivered exceptional quality at an affordable price for our school.', 1, 4, '2026-12-26 09:34:51', '2026-12-26 09:34:51');

TRUNCATE TABLE `quote_requests`;
INSERT INTO `quote_requests` (`id`, `reference_code`, `customer_name`, `phone`, `whatsapp_number`, `email`, `province`, `town_or_area`, `property_type`, `service_category`, `selected_services`, `preferred_visit_date`, `request_free_consultation`, `estimated_depth_meters`, `solar_preference`, `estimator_snapshot`, `estimated_total_usd`, `notes`, `payment_acknowledgment`, `status`, `quoted_amount_usd`, `scheduled_visit_at`, `admin_notes`, `created_at`, `updated_at`) VALUES
(1, 'VAT-2026-1042', 'Tafadzwa Nyoni', '+263 772 845 119', '+263 772 845 119', 'tnyoni@gmail.com', 'Harare', 'Hatcliffe Extension', 'residential', 'both', '["Geophysical Surveys","Borehole Drilling & Casing","Solar Pumping Systems","Tank Installation"]', '2026-12-29', 1, 50, '1HP Solar Submersible Pump + 5,000L Tank', NULL, 3250, 'Looking for free site consultation first on Saturday morning. Corner residential stand with easy truck access.', 1, 'new', NULL, NULL, NULL, '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(2, 'VAT-2026-1038', 'KudzaiChirwa Agro Enterprises', '+263 714 390 220', '+263 774 390 220', 'projects@chirwaagro.co.zw', 'Mashonaland East', 'Beatrice / Chihota Border', 'farm_plot', 'borehole', '["Geophysical Surveys","Borehole Drilling & Casing","Water Testing Analysis"]', '2026-12-27', 1, 75, NULL, NULL, 2650, '2-hectare market gardening plot. Need siting + 75m borehole for drip irrigation.', 1, 'site_visit_scheduled', 2580, '2026-12-27 10:00:00', 'Surveyor Munya scheduled for 10:00 AM site inspection.', '2026-12-26 09:34:51', '2026-12-26 09:34:51'),
(3, 'VAT-2026-1029', 'Dr. Patience Sibanda', '+263 778 901 445', '+263 778 901 445', 'psibanda@cliniccare.co.zw', 'Midlands', 'Gweru CBD', 'commercial', 'solar', '["Home & Office Solar Solutions","Backup Power Systems","Solar Street Lights"]', '2026-12-24', 1, NULL, '5kVA Hybrid + 10kWh Lithium + 4 Solar Street Lights', NULL, 3830, 'Private medical clinic needing 24/7 vaccine fridge and lighting backup.', 1, 'quoted', 3750, NULL, 'Formal invoice quotation sent via WhatsApp & Email. Client confirming installation date.', '2026-12-26 09:34:51', '2026-12-26 09:34:51');

TRUNCATE TABLE `contact_inquiries`;
INSERT INTO `contact_inquiries` (`id`, `name`, `phone`, `email`, `subject`, `message`, `status`, `admin_notes`, `created_at`, `updated_at`) VALUES
(1, 'Blessing Makoni', '+263 773 512 808', 'bmakoni@yahoo.com', 'Borehole Flushing in Marondera', 'Good day Vatican team, our 50m borehole drilled 6 years ago is now pumping muddy water with reduced pressure. How soon can your compressor team come to Marondera?', 'unread', NULL, '2026-12-26 09:34:51', '2026-12-26 09:34:51');

SET FOREIGN_KEY_CHECKS = 1;
