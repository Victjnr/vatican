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
  `image_url` varchar(255) DEFAULT NULL,
  `base_price_usd` decimal(10,2) NOT NULL DEFAULT '0.00',
  `per_meter_rate_usd` decimal(10,2) DEFAULT NULL,
  `default_depth_meters` int unsigned DEFAULT NULL,
  `min_depth_meters` int unsigned DEFAULT NULL,
  `max_depth_meters` int unsigned DEFAULT NULL,
  `system_capacity_label` varchar(160) DEFAULT NULL,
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
(1, 'Vatican Operations Admin', 'vaticanboreholes@gmail.com', NULL, '$2y$12$ep22y.SydKlhtEaU7e6kUeYZy7pDuvJMuvSFhjjYWGPMS1wGz27MC', NULL, '2026-12-29 18:38:21', '2026-12-29 18:38:21', 'admin', '+263 775 162 495');

TRUNCATE TABLE `company_settings`;
INSERT INTO `company_settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES
(1, 'company_name', 'Vatican Drilling and Solar Systems', 'brand', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(2, 'short_name', 'VATICAN', 'brand', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(3, 'tagline', 'Reliable Water. Reliable Energy. Reliable Service.', 'brand', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(4, 'solar_motto', 'Save Energy, Reduce Costs & Stay Powered 24/7', 'brand', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(5, 'quality_promise', 'Guaranteed Depth, Clean Water and Professional Services!', 'brand', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(6, 'payment_policy', 'Payment on Site — Fix & Supply', 'policy', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(7, 'coverage_badge', 'We Supply Everywhere in Zimbabwe', 'brand', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(8, 'phone_primary', '+263 775 162 495', 'contact', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(9, 'phone_secondary', '+263 719 162 495', 'contact', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(10, 'whatsapp_number', '263775162495', 'contact', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(11, 'email', 'vaticanboreholes@gmail.com', 'contact', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(12, 'address', 'Londas Business Centre, Chihota, Zimbabwe', 'contact', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(13, 'working_hours', 'Mon – Sat: 07:00 – 18:00 | After-Sales Support 24/7', 'contact', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(14, 'facebook_url', 'https://www.facebook.com', 'social', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(15, 'tiktok_url', 'https://www.tiktok.com', 'social', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(16, 'years_experience', '5+', 'stats', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(17, 'boreholes_drilled', '10+', 'stats', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(18, 'solar_installations', '15+', 'stats', '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(19, 'provinces_covered', '10 / 10', 'stats', '2026-12-29 18:38:21', '2026-12-29 18:38:21');

TRUNCATE TABLE `services`;
INSERT INTO `services` (`id`, `category`, `title`, `slug`, `short_description`, `full_description`, `icon_key`, `features`, `starting_price_usd`, `price_unit`, `is_featured`, `is_active`, `sort_order`, `created_at`, `updated_at`) VALUES
(1, 'borehole', 'Geophysical Surveys', 'geophysical-surveys', 'Hydrogeological groundwater siting to pinpoint high-yield underground fractures and geology before drilling.', 'Our specialists conduct electronic groundwater and geological assessments across Zimbabwe to determine optimal drilling coordinates, expected fracture depth, and whether Class 6 or heavy-duty Class 10 casing is required for your ground conditions.', 'radar', '["Electronic underground aquifer & fracture detection","Geological assessment for Class 6 vs Class 10 casing selection","Primary and backup drilling points marked on site","Nationwide surveys across all 10 provinces in Zimbabwe"]', NULL, 'Site assessment quote', 1, 1, 1, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(2, 'borehole', 'Borehole Drilling & Casing', 'borehole-drilling-casing', 'Rotary rock & overburden drilling lined with genuine 140mm Class 6 (~3.3mm) or heavy-duty Class 10 (~4.4mm) casing.', 'We drill reliable residential, farm, and institutional boreholes engineered around your site geology—offering economical Class 6 casing where ground conditions allow and heavy-duty Class 10 casing for demanding ground pressure and long-term structural strength.', 'drill', '["Guaranteed target depth & professional geological logging","140mm Class 6 (~3.3mm wall) & heavy-duty Class 10 (~4.4mm wall) uPVC casing","Washed filter gravel packing & concrete sanitary wellhead seal","Expert guidance \\u2014 never choose casing by price alone"]', NULL, 'Geology-based site quote', 1, 1, 2, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(3, 'borehole', 'Pump Installation & Maintenance', 'pump-installation', 'Supply, sizing, and maintenance of solar DC/AC hybrid and electric submersible borehole pumps.', 'We supply, install, and service high-efficiency submersible water pumps matched to your borehole depth, yield, and head pressure—complete with HDPE poly pipes, safety suspension cable, dry-run protection, and responsive after-sales support.', 'pump', '["Solar DC, Hybrid AC\\/DC & electric submersible borehole pumps","HDPE drop pipes, baseplate, safety rope & waterproof cabling","Dry-run, over-voltage & surge protection control boxes","Ongoing pump servicing & responsive after-sales support"]', NULL, 'Supply & install quote', 1, 1, 3, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(4, 'borehole', 'Irrigation & Drip Irrigation Systems', 'irrigation-systems', 'Farm, plot, and homestead water reticulation, overhead sprinklers, and water-saving drip irrigation setups.', 'Turn your borehole and solar pumping investment into year-round crop productivity. We design and plumb drip irrigation lines, horticultural plot reticulation, tank distribution headers, and automated watering zones.', 'tank', '["Water-efficient drip irrigation lines for horticulture & plots","Borehole-to-tank-to-field pipeline trenching & pressure sizing","Filtration strainers, valves & zone distribution manifolds","Solar-powered zero-fuel farm irrigation integration"]', NULL, 'Custom plot/farm quote', 1, 1, 4, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(5, 'borehole', 'Borehole Flushing & Rehabilitation', 'borehole-flushing-maintenance', 'High-pressure air compressor flushing, silt clearing, pump retrieval, and yield restoration.', 'Restore silted, muddy, or low-yielding boreholes back to clean, dependable flow. Our maintenance crew deploys high-pressure air flushing equipment to remove sediment buildup, inspect casing integrity, and recover stuck pumps.', 'wrench', '["High-pressure air-lift silt, mud & sand flushing","Stuck submersible pump retrieval & cable replacement","Yield recovery testing & static water level verification","Preventive borehole health checks & servicing"]', NULL, 'Per maintenance visit', 1, 1, 5, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(6, 'borehole', 'Tank Stand & Water Testing', 'tank-installation', 'Elevated galvanized steel tank stands (2,500L–10,000L tanks), booster pumps, and potable water quality testing.', 'We fabricate sturdy galvanized steel tank stands on concrete footings, mount UV-stabilized water storage tanks with automatic float switches, and arrange physical, chemical, and bacteriological water quality analysis for safe drinking water.', 'flask', '["2,500L, 5,000L & 10,000L tanks on fabricated steel stands","Automatic float switch & household booster pump plumbing","Potable drinking water lab analysis & filtration guidance","Clean trenching & domestic tap connection"]', NULL, 'Tank + stand quote', 1, 1, 6, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(7, 'solar', 'Home & Business Solar Systems (1 kVA – 10 kVA)', 'home-office-solar-solutions', 'Grid-tie & off-grid hybrid solar installations from 1 kVA ($650) to 10 kVA ($4,000) using Deye, Sumry, Must & Growatt.', 'Power your home, farm, or business with genuine Tier-1 solar hardware. Every package includes Solar Panels (Longi, Jinko, JA Solar, Canadian Solar, Aiko 430W–620W), a Hybrid Inverter (Deye, Sumry, Must, Growatt), Lithium Battery (Deye, Dyness, SVOLT, Pylontech), Mounting Kit, Protection Equipment, and Professional Installation.', 'home-solar', '["Official packages from 1 kVA ($650) up to 10 kVA ($4,000)","Trusted inverters: Deye, Sumry, Must & Growatt","430W\\u2013620W panels: Longi, Jinko, JA Solar, Canadian Solar & Aiko","24V & 48V (5.12kWh) lithium batteries: Deye, Dyness, SVOLT, Must, Pylontech & Sumry"]', 650, '1 kVA installed package', 1, 1, 7, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(8, 'solar', 'Solar Water Pumping Systems', 'solar-pumping-systems', 'Ground-mounted & rooftop solar borehole pumping arrays delivering zero-fuel water for farms and homesteads.', 'Eliminate generator fuel and ZESA bills for water pumping. We erect heavy-duty galvanized ground-mount or roof solar arrays paired with MPPT pump controllers and stainless-steel solar submersible pumps.', 'solar-pump', '["DC & Hybrid AC\\/DC solar submersible borehole pumping kits","Galvanized ground-mounted & roof-mounted solar structures","MPPT smart controllers with tank-full & dry-well protection","Built for homesteads, livestock, schools & farm irrigation"]', NULL, 'Sized to borehole depth', 1, 1, 8, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(9, 'solar', 'Solar Equipment & Accessories Supply', 'backup-power-systems', 'Genuine inverters, 430W–620W panels, 5.12kWh lithium batteries, cables, MC4 connectors, breakers & surge protection.', 'We stock and supply genuine solar equipment and balance-of-system accessories from world-leading brands—whether you are expanding an existing array, upgrading to 51.2V 100Ah (5.12kWh) lithium storage, or purchasing protection hardware.', 'battery', '["Deye, Sumry, Must, Growatt inverters & 5.12kWh lithium banks","Solar cables, MC4 connectors, mounting rails & roof brackets","DC & AC circuit breakers, surge protection & changeover switches","Guaranteed genuine products from trusted brands"]', NULL, 'Catalogue equipment pricing', 1, 1, 9, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(10, 'solar', 'Solar Street & Security Lighting', 'solar-street-lights', 'Weatherproof dusk-to-dawn LED solar street lights and floodlights for compounds, farms, and business centres.', 'Keep driveways, homesteads, schools, and business premises brightly lit all night with automatic dusk-to-dawn IP66 LED solar street lights and motion-sensing security floodlights.', 'streetlight', '["High-lumen IP66 weatherproof LED solar street & floodlights","Automatic dusk-to-dawn sensor & motion dimming","Pole & wall mounting brackets with professional installation","Multi-night rainy\\/cloudy battery autonomy"]', NULL, 'Supply & install quote', 1, 1, 10, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(11, 'solar', 'Solar Maintenance, Upgrades & After-Sales Support', 'system-maintenance-repair', 'Inverter diagnostics, lithium battery upgrades, protection rewiring, panel cleaning, and dedicated after-sales care.', 'Protect your solar investment for the long haul. Our electricians provide system health audits, protection box retrofits (DC/AC breakers, surge arrestors, changeover switches), battery bank expansions, and responsive after-sales support.', 'maintenance', '["Inverter diagnostics, smart monitoring setup & firmware tuning","Lead-acid to 24V\\/48V lithium battery bank upgrades","Surge protection, earthing & changeover switch retrofits","Dedicated after-sales technical support across Zimbabwe"]', NULL, 'Service & diagnostic call', 1, 1, 11, '2026-12-29 18:38:21', '2026-12-29 18:38:21');

TRUNCATE TABLE `estimator_packages`;
INSERT INTO `estimator_packages` (`id`, `category`, `code`, `name`, `subtitle`, `base_price_usd`, `per_meter_rate_usd`, `default_depth_meters`, `min_depth_meters`, `max_depth_meters`, `system_capacity_label`, `included_items`, `optional_addons`, `badge_text`, `is_active`, `sort_order`, `created_at`, `updated_at`, `image_url`) VALUES
(1, 'solar', 'solar-pkg-1kva', '1 kVA Solar Installation Package', 'Starter backup & solar lighting kit for essential lights, Wi-Fi, TV, phone/laptop charging & entertainment', 650, NULL, NULL, NULL, NULL, '1 kVA Hybrid System • Panels + Lithium Battery + Protection & Install', '["Solar Panels (Tier-1: Longi \\/ Jinko \\/ JA Solar \\/ Canadian Solar \\/ Aiko)","Hybrid Inverter (Deye \\/ Sumry \\/ Must \\/ Growatt)","Lithium Battery Storage (24V \\/ 48V LiFePO4)","Complete Roof Mounting Kit, Rails & Brackets","Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)","Professional Installation & After-Sales Support"]', '[]', 'Starter Package', 1, 1, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(2, 'solar', 'solar-pkg-2kva', '2 kVA Solar Installation Package', 'Compact home solar package for lighting, TV, Wi-Fi, laptops, decoder & small efficient appliances', 850, NULL, NULL, NULL, NULL, '2 kVA Hybrid System • Panels + Lithium Battery + Protection & Install', '["Solar Panels (Tier-1: Longi \\/ Jinko \\/ JA Solar \\/ Canadian Solar \\/ Aiko)","Hybrid Inverter (Deye \\/ Sumry \\/ Must \\/ Growatt)","Lithium Battery Storage (24V \\/ 48V LiFePO4)","Complete Roof Mounting Kit, Rails & Brackets","Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)","Professional Installation & After-Sales Support"]', '[]', 'Compact Home', 1, 2, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(3, 'solar', 'solar-pkg-3kva', '3 kVA Solar Installation Package', 'Reliable home solar system powering lights, upright fridge, TV, Wi-Fi, laptops & security lights', 1100, NULL, NULL, NULL, NULL, '3 kVA / 3.5 kVA Class • 4–5 Panels + Lithium Battery + Full Install', '["Solar Panels (Tier-1: Longi \\/ Jinko \\/ JA Solar \\/ Canadian Solar \\/ Aiko)","Hybrid Inverter (Deye \\/ Sumry \\/ Must \\/ Growatt)","Lithium Battery Storage (24V \\/ 48V LiFePO4)","Complete Roof Mounting Kit, Rails & Brackets","Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)","Professional Installation & After-Sales Support"]', '[]', 'Popular Home Starter', 1, 3, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(4, 'solar', 'solar-pkg-4kva', '4 kVA Solar Installation Package', 'Featured family home package running fridges, deep freezer, lights, entertainment, workstations & light water pumping', 1650, NULL, NULL, NULL, NULL, '4 kVA / 4.2 kVA Class • 5–6 × 550W Panels + 1 × 5.12kWh Lithium Battery', '["Solar Panels (Tier-1: Longi \\/ Jinko \\/ JA Solar \\/ Canadian Solar \\/ Aiko)","Hybrid Inverter (Deye \\/ Sumry \\/ Must \\/ Growatt)","Lithium Battery Storage (24V \\/ 48V LiFePO4)","Complete Roof Mounting Kit, Rails & Brackets","Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)","Professional Installation & After-Sales Support"]', '[]', 'Featured Value', 1, 4, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(5, 'solar', 'solar-pkg-5kva', '5 kVA Solar Installation Package', 'Full home & office hybrid solar system capable of running household appliances plus a submersible borehole pump', 1850, NULL, NULL, NULL, NULL, '5 kVA Hybrid • 6–8 × 550W Panels + 1–2 × 5.12kWh Lithium Battery', '["Solar Panels (Tier-1: Longi \\/ Jinko \\/ JA Solar \\/ Canadian Solar \\/ Aiko)","Hybrid Inverter (Deye \\/ Sumry \\/ Must \\/ Growatt)","Lithium Battery Storage (24V \\/ 48V LiFePO4)","Complete Roof Mounting Kit, Rails & Brackets","Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)","Professional Installation & After-Sales Support"]', '[]', 'Best Seller 5 kVA', 1, 5, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(6, 'solar', 'solar-pkg-6kva', '6 kVA Solar Installation Package', 'High-capacity residential & small business package for multiple fridges/freezers, borehole pump & office loads', 2150, NULL, NULL, NULL, NULL, '6 kVA / 6.2 kVA Class • 8–10 × 550W Panels + 2 × 5.12kWh Lithium Batteries', '["Solar Panels (Tier-1: Longi \\/ Jinko \\/ JA Solar \\/ Canadian Solar \\/ Aiko)","Hybrid Inverter (Deye \\/ Sumry \\/ Must \\/ Growatt)","Lithium Battery Storage (24V \\/ 48V LiFePO4)","Complete Roof Mounting Kit, Rails & Brackets","Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)","Professional Installation & After-Sales Support"]', '[]', 'Heavy-Duty Home', 1, 6, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(7, 'solar', 'solar-pkg-7kva', '7 kVA Solar Installation Package', 'Expanded off-grid & hybrid power capacity for large homesteads, clinics, lodges & agro-plots', 2650, NULL, NULL, NULL, NULL, '7 kVA Hybrid System • High-Output Array + Dual Lithium Storage + Full Install', '["Solar Panels (Tier-1: Longi \\/ Jinko \\/ JA Solar \\/ Canadian Solar \\/ Aiko)","Hybrid Inverter (Deye \\/ Sumry \\/ Must \\/ Growatt)","Lithium Battery Storage (24V \\/ 48V LiFePO4)","Complete Roof Mounting Kit, Rails & Brackets","Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)","Professional Installation & After-Sales Support"]', '[]', 'Large Homestead', 1, 7, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(8, 'solar', 'solar-pkg-8kva', '8 kVA Solar Installation Package', 'Executive residence, farm & commercial solar plant running heavy pumps, refrigeration, security & office equipment', 3100, NULL, NULL, NULL, NULL, '8 kVA Hybrid • 10–12 × 550W Panels + 2–3 × 5.12kWh Lithium Batteries', '["Solar Panels (Tier-1: Longi \\/ Jinko \\/ JA Solar \\/ Canadian Solar \\/ Aiko)","Hybrid Inverter (Deye \\/ Sumry \\/ Must \\/ Growatt)","Lithium Battery Storage (24V \\/ 48V LiFePO4)","Complete Roof Mounting Kit, Rails & Brackets","Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)","Professional Installation & After-Sales Support"]', '[]', 'Executive / Commercial', 1, 8, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(9, 'solar', 'solar-pkg-9kva', '9 kVA Solar Installation Package', 'High-demand commercial, institutional & agricultural hybrid solar power solution for continuous 24/7 operation', 3600, NULL, NULL, NULL, NULL, '9 kVA Hybrid System • Commercial Array + Multi-Battery Bank + Full Install', '["Solar Panels (Tier-1: Longi \\/ Jinko \\/ JA Solar \\/ Canadian Solar \\/ Aiko)","Hybrid Inverter (Deye \\/ Sumry \\/ Must \\/ Growatt)","Lithium Battery Storage (24V \\/ 48V LiFePO4)","Complete Roof Mounting Kit, Rails & Brackets","Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)","Professional Installation & After-Sales Support"]', '[]', 'Commercial Grade', 1, 9, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(10, 'solar', 'solar-pkg-10kva', '10 kVA Solar Installation Package', 'Flagship 10 kVA power system for estates, offices, schools, farms & commercial operations seeking full energy independence', 4000, NULL, NULL, NULL, NULL, '10 kVA Flagship • 12–14 × 550W Panels + 3–4 × 5.12kWh Lithium Batteries', '["Solar Panels (Tier-1: Longi \\/ Jinko \\/ JA Solar \\/ Canadian Solar \\/ Aiko)","Hybrid Inverter (Deye \\/ Sumry \\/ Must \\/ Growatt)","Lithium Battery Storage (24V \\/ 48V LiFePO4)","Complete Roof Mounting Kit, Rails & Brackets","Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch, Solar Cables & MC4)","Professional Installation & After-Sales Support"]', '[]', 'Flagship 10 kVA', 1, 10, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(11, 'borehole', 'borehole-class-6-drilling', 'Class 6 Borehole Drilling (140 mm Casing)', 'First 40 metres at $850, plus $23 per extra metre (economical option where stable ground conditions allow)', 850, 23, 40, 40, 120, '140 mm Class 6 Casing (approx. 3.3 mm wall) • First 40m Covered', '["Borehole drilling and 140 mm Class 6 casing for first 40 metres ($850)","Extra drilling depth beyond 40m charged at $23 per metre","Double casing charged separately ($23 per metre) if required by geology","Optional Geological Borehole Survey available at $80","Quotation valid for 14 days \\u2022 Payment on site before commencement of drilling works"]', '[]', 'Class 6 Drilling', 1, 11, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL),
(12, 'borehole', 'borehole-class-10-drilling', 'Class 10 Heavy-Duty Borehole Drilling (140 mm Casing)', 'First 40 metres at $1,150, plus $28 per extra metre (thicker 4.4 mm wall for demanding ground pressure)', 1150, 28, 40, 40, 150, '140 mm Class 10 Heavy-Duty Casing (approx. 4.4 mm wall) • First 40m Covered', '["Borehole drilling and heavy-duty 140 mm Class 10 casing for first 40 metres ($1,150)","Extra drilling depth beyond 40m charged at $28 per metre","Double casing charged separately ($28 per metre) if required by geology","Optional Geological Borehole Survey available at $80","Quotation valid for 14 days \\u2022 Payment on site before commencement of drilling works"]', '[]', 'Heavy-Duty Class 10', 1, 12, '2026-12-29 18:38:21', '2026-12-29 18:38:21', NULL);

TRUNCATE TABLE `projects`;
INSERT INTO `projects` (`id`, `title`, `slug`, `category`, `location`, `province`, `client_type`, `depth_meters`, `yield_lph`, `solar_capacity`, `summary`, `challenge_and_solution`, `image_url`, `completed_date`, `is_featured`, `is_published`, `created_at`, `updated_at`) VALUES
(1, '60m Homestead Borehole & Ground-Mount Solar Pumping Array', 'chihota-homestead-borehole-solar-pump', 'solar_pumping', 'Chihota Homestead', 'Mashonaland East', 'Residential', 60, 3800, 'Ground-Mount Solar Array + 5,000L Elevated Tank', 'Geophysical siting, 60m rotary drilling with heavy-duty Class 10 casing, and direct solar pumping into an elevated green water tank supplying house and drip garden.', NULL, '/images/solar-pumping.jpg', '2026-11-18', 1, 1, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(2, '75m High-Yield Agricultural Borehole & Irrigation Supply', 'marondera-horticulture-borehole-drilling', 'borehole', 'Marondera Plot', 'Mashonaland East', 'Agricultural / Farm', 75, 6500, 'Class 10 Casing + Submersible Pump', 'Hydrogeological survey, 75m deep borehole drilling, heavy-wall 140mm Class 10 casing, gravel packing, and air-lift flushing for horticultural irrigation.', NULL, '/images/borehole-drilling.jpg', '2026-10-29', 1, 1, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(3, 'Deye Hybrid Inverter & Dual Sumry Lithium Battery Installation', 'ruwa-executive-home-5kva-solar', 'home_solar', 'Ruwa, Harare East', 'Harare', 'Residential', NULL, NULL, 'Deye Hybrid + Dual Sumry 5.12kWh Lithium + Rooftop Array', 'Neat tiled-roof monocrystalline solar array paired with a wall-mounted Deye hybrid inverter, dual Sumry lithium batteries, and full AC/DC protection box powering the entire home and borehole pump.', NULL, '/images/home-office-solar.jpg', '2026-11-05', 1, 1, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(4, 'Rooftop Solar & Elevated Steel Tank Stand Water System', 'norton-school-borehole-tank-installation', 'tank_installation', 'Norton', 'Mashonaland West', 'Residential / Homestead', 55, 4500, '5,000L Elevated Tank Stand + Rooftop Solar', 'Complete clean water and solar infrastructure combining a 55m cased borehole, fabricated galvanized steel stand with 5,000L tank, and rooftop hybrid solar power.', NULL, '/images/hero-rig-solar.jpg', '2026-09-21', 1, 1, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(5, 'Borehole Flushing, Pump Maintenance & Perimeter Solar Lights', 'gweru-agro-plot-flushing-and-streetlights', 'borehole', 'Gweru', 'Midlands', 'Commercial / Plot', 68, 3400, 'Submersible Pump Upgrade + LED Solar Lights', 'Rehabilitated a silted borehole using high-pressure compressor flushing, fitted a new stainless-steel submersible pump with surge protection, and installed outdoor solar lighting.', NULL, '/images/borehole-drilling.jpg', '2026-08-14', 0, 1, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(6, '10 kVA Commercial Hybrid Solar Plant (14 × 550W Panels)', 'bindura-commercial-office-10kva-solar', 'home_solar', 'Bindura', 'Mashonaland Central', 'Commercial / Office', NULL, NULL, '10 kVA Hybrid + 3 × 5.12kWh Lithium + 14 × 550W Panels', 'Flagship 10 kVA solar installation delivering silent, uninterrupted 24/7 power for commercial offices, refrigeration, and security systems.', NULL, '/images/home-office-solar.jpg', '2026-10-08', 0, 1, '2026-12-29 18:38:21', '2026-12-29 18:38:21');

TRUNCATE TABLE `testimonials`;
INSERT INTO `testimonials` (`id`, `client_name`, `client_role`, `location`, `service_category`, `rating`, `quote`, `is_published`, `sort_order`, `created_at`, `updated_at`) VALUES
(1, 'Mr. Tendai Moyo', 'Homestead & Plot Owner', 'Chihota, Mashonaland East', 'both', 5, 'Vatican surveyed our plot, advised us honestly on heavy-duty Class 10 casing, drilled to 60 metres, and mounted our solar pump and tank stand cleanly. Payment was done right on site!', 1, 1, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(2, 'Mrs. Rumbidzai Chikwanda', 'Homeowner', 'Ruwa, Harare', 'solar', 5, 'Our 5 kVA Deye and lithium solar installation from Vatican runs our borehole pump, deep freezer, lights, and Wi-Fi effortlessly. Neat conduit work and great after-sales support.', 1, 2, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(3, 'Eng. Farai Mutasa', 'Horticulture Farmer', 'Marondera', 'borehole', 5, 'Their siting hit a strong fracture at 58m and their irrigation pump setup keeps our drip lines watered all week with zero fuel costs.', 1, 3, '2026-12-29 18:38:21', '2026-12-29 18:38:21'),
(4, 'Headmaster S. Ndlovu', 'School Committee', 'Norton, Mashonaland West', 'both', 5, 'From site consultation to drilling and erecting our elevated tank stand, Vatican Drilling and Solar Systems delivered reliable water and power at very fair prices.', 1, 4, '2026-12-29 18:38:21', '2026-12-29 18:38:21');

TRUNCATE TABLE `quote_requests`;
TRUNCATE TABLE `contact_inquiries`;
INSERT INTO `contact_inquiries` (`id`, `name`, `phone`, `email`, `subject`, `message`, `status`, `admin_notes`, `created_at`, `updated_at`) VALUES
(1, 'Blessing Makoni', '+263 773 512 808', 'bmakoni@yahoo.com', '5 kVA Solar Quotation Inquiry', 'Good day Vatican team, I saw your $1,850 5 kVA solar package catalogue and would like to arrange a site assessment in Marondera.', 'unread', NULL, '2026-12-29 18:38:21', '2026-12-29 18:38:21');

SET FOREIGN_KEY_CHECKS = 1;
