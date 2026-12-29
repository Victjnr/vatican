export type ServiceCategory = 'borehole' | 'solar'
export type EstimatorCategory = 'borehole' | 'solar' | 'combo'
export type ProjectCategory = 'borehole' | 'solar_pumping' | 'home_solar' | 'tank_installation'
export type PropertyType = 'residential' | 'farm_plot' | 'commercial' | 'institution'
export type QuoteServiceCategory = 'borehole' | 'solar' | 'both'

export type QuoteStatus =
  | 'new'
  | 'contacted'
  | 'site_visit_scheduled'
  | 'quoted'
  | 'approved'
  | 'completed'
  | 'cancelled'

export type InquiryStatus = 'unread' | 'read' | 'replied'

export interface CompanySettings {
  company_name: string
  short_name: string
  tagline: string
  solar_motto: string
  quality_promise: string
  payment_policy: string
  coverage_badge: string
  phone_primary: string
  phone_secondary: string
  whatsapp_number: string
  email: string
  address: string
  working_hours: string
  facebook_url: string
  tiktok_url: string
  years_experience: string
  boreholes_drilled: string
  solar_installations: string
  provinces_covered: string
  [key: string]: string
}

export interface ServiceItem {
  id: number
  category: ServiceCategory
  title: string
  slug: string
  short_description: string
  full_description: string
  icon_key: string
  features: string[]
  starting_price_usd: number | null
  price_unit: string | null
  is_featured: boolean
  is_active: boolean
  sort_order: number
}

export interface EstimatorAddon {
  id: string
  label: string
  price_usd: number
}

export interface EstimatorPackage {
  id: number
  category: EstimatorCategory
  code: string
  name: string
  subtitle: string | null
  image_url: string | null
  base_price_usd: number
  per_meter_rate_usd: number | null
  default_depth_meters: number | null
  min_depth_meters: number | null
  max_depth_meters: number | null
  system_capacity_label: string | null
  included_items: string[]
  optional_addons: EstimatorAddon[]
  badge_text: string | null
  is_active: boolean
  sort_order: number
}

export interface EstimatorSnapshot {
  package_code: string
  package_name: string
  category: EstimatorCategory
  depth_meters: number | null
  extra_depth_cost_usd: number
  selected_addons: EstimatorAddon[]
  estimated_total_usd: number
}

export interface ProjectItem {
  id: number
  title: string
  slug: string
  category: ProjectCategory
  location: string
  province: string
  client_type: string
  depth_meters: number | null
  yield_lph: number | null
  solar_capacity: string | null
  summary: string
  challenge_and_solution: string | null
  image_url: string | null
  completed_date: string | null
  is_featured: boolean
  is_published: boolean
}

export interface TestimonialItem {
  id: number
  client_name: string
  client_role: string | null
  location: string
  service_category: QuoteServiceCategory
  rating: number
  quote: string
  is_published: boolean
  sort_order: number
}

export type CatalogueCategory = 'solar' | 'borehole' | 'general'

export interface CatalogueFlyerItem {
  id: string
  title: string
  subtitle: string
  category: CatalogueCategory
  image_url: string
  download_filename: string
  file_size_kb: number | null
}

export interface BootstrapPayload {
  settings: CompanySettings
  services: ServiceItem[]
  estimator_packages: EstimatorPackage[]
  projects: ProjectItem[]
  testimonials: TestimonialItem[]
  catalogues?: CatalogueFlyerItem[]
  provinces: string[]
}

export interface QuoteRequestPayload {
  customer_name: string
  phone: string
  whatsapp_number?: string
  email?: string
  province: string
  town_or_area: string
  property_type: PropertyType
  service_category: QuoteServiceCategory
  selected_services: string[]
  preferred_visit_date?: string
  request_free_consultation: boolean
  estimated_depth_meters?: number | null
  solar_preference?: string
  estimator_snapshot?: EstimatorSnapshot | null
  estimated_total_usd?: number | null
  notes?: string
  payment_acknowledgment: boolean
}

export interface QuoteRequestRecord extends QuoteRequestPayload {
  id: number
  reference_code: string
  status: QuoteStatus
  quoted_amount_usd: number | null
  scheduled_visit_at: string | null
  admin_notes: string | null
  created_at: string
  updated_at: string
}

export interface QuoteSubmissionResponse {
  message: string
  reference_code: string
  quote: QuoteRequestRecord
  whatsapp_url: string
}

export interface TrackedQuoteStatus {
  reference_code: string
  customer_name: string
  province: string
  town_or_area: string
  service_category: QuoteServiceCategory
  selected_services: string[] | null
  status: QuoteStatus
  preferred_visit_date: string | null
  scheduled_visit_at: string | null
  estimated_total_usd: number | null
  quoted_amount_usd: number | null
  submitted_at: string | null
}

export interface ContactInquiryPayload {
  name: string
  phone: string
  email?: string
  subject: string
  message: string
}

export interface ContactInquiryRecord extends ContactInquiryPayload {
  id: number
  status: InquiryStatus
  admin_notes: string | null
  created_at: string
}

export interface AdminUser {
  id: number
  name: string
  email: string
  role: string
  phone: string | null
}

export interface AdminOverviewData {
  counts: {
    total_quotes: number
    new_quotes: number
    scheduled_visits: number
    quoted_or_approved: number
    completed_quotes: number
    unread_inquiries: number
    total_services: number
    total_projects: number
    total_testimonials: number
  }
  pipeline: {
    estimated_pipeline_usd: number
    quoted_pipeline_usd: number
    approved_value_usd: number
  }
  by_category: {
    borehole: number
    solar: number
    both: number
  }
  by_status: Record<string, number>
  top_provinces: Array<{ province: string; total: number }>
  recent_quotes: QuoteRequestRecord[]
  recent_inquiries: ContactInquiryRecord[]
}
