import type {
  AdminOverviewData,
  AdminUser,
  BootstrapPayload,
  CompanySettings,
  ContactInquiryPayload,
  ContactInquiryRecord,
  EstimatorPackage,
  ProjectItem,
  QuoteRequestPayload,
  QuoteRequestRecord,
  QuoteSubmissionResponse,
  ServiceItem,
  TestimonialItem,
  TrackedQuoteStatus,
} from '../types/api'

const RAW_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? ''
export const API_BASE = RAW_BASE.replace(/\/+$/, '')

const TOKEN_STORAGE_KEY = 'vatican_admin_token'

export function getStoredAdminToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY)
  } catch {
    return null
  }
}

export function setStoredAdminToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function resolveAssetUrl(path: string | null | undefined): string {
  if (!path) return '/images/hero-rig-solar.jpg'
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  if (path.startsWith('/uploads/') && API_BASE) {
    return `${API_BASE}${path}`
  }
  return path
}

export function buildWhatsAppLink(rawPhone: string, text: string): string {
  const digits = rawPhone.replace(/\D+/g, '') || '263775162495'
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

export class ApiError extends Error {
  status: number
  errors?: Record<string, string[]>

  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getStoredAdminToken()
  const isFormData = typeof FormData !== 'undefined' && init.body instanceof FormData

  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...((init.headers as Record<string, string> | undefined) ?? {}),
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response: Response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers,
    })
  } catch {
    throw new ApiError(
      'Unable to reach the server right now. Please check your connection or contact us directly via WhatsApp or phone.',
      0,
    )
  }

  if (response.status === 204) {
    return undefined as T
  }

  let payload: unknown = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    const obj = (payload ?? {}) as {
      message?: string
      errors?: Record<string, string[]>
    }
    const firstValidationMsg = obj.errors
      ? Object.values(obj.errors).flat()[0]
      : undefined

    const rawMessage = firstValidationMsg || obj.message || ''
    const isInternalLeak =
      response.status >= 500 ||
      /SQLSTATE|PDOException|QueryException|Stack trace|vendor[\\/]/i.test(rawMessage)

    const safeMessage = isInternalLeak
      ? 'Our online service is temporarily unavailable. Please try again shortly or reach our team directly on WhatsApp or by phone.'
      : rawMessage || 'We could not complete that request. Please review your details and try again.'

    throw new ApiError(safeMessage, response.status, obj.errors)
  }

  return payload as T
}

export const api = {
  // Public Endpoints
  getBootstrap: () => request<BootstrapPayload>('/api/v1/bootstrap'),
  submitQuote: (data: QuoteRequestPayload) =>
    request<QuoteSubmissionResponse>('/api/v1/quotes', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  trackQuote: (referenceCode: string, phoneLast4?: string) => {
    const qs = phoneLast4 ? `?phone_last4=${encodeURIComponent(phoneLast4)}` : ''
    return request<TrackedQuoteStatus>(
      `/api/v1/quotes/track/${encodeURIComponent(referenceCode.trim())}${qs}`,
    )
  },
  submitInquiry: (data: ContactInquiryPayload) =>
    request<{ message: string; inquiry_id: number }>('/api/v1/inquiries', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Admin Auth
  login: (email: string, password: string) =>
    request<{ message: string; token: string; user: AdminUser }>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => request<{ user: AdminUser }>('/api/v1/auth/me'),
  logout: () =>
    request<{ message: string }>('/api/v1/auth/logout', {
      method: 'POST',
    }),
  updatePassword: (current_password: string, new_password: string, new_password_confirmation: string) =>
    request<{ message: string }>('/api/v1/auth/password', {
      method: 'PUT',
      body: JSON.stringify({ current_password, new_password, new_password_confirmation }),
    }),

  // Admin Dashboard & Operations
  getAdminOverview: () => request<AdminOverviewData>('/api/v1/admin/overview'),
  getAdminQuotes: (params?: { status?: string; service_category?: string; search?: string }) => {
    const searchParams = new URLSearchParams()
    if (params?.status && params.status !== 'all') searchParams.set('status', params.status)
    if (params?.service_category && params.service_category !== 'all') {
      searchParams.set('service_category', params.service_category)
    }
    if (params?.search) searchParams.set('search', params.search)
    const qs = searchParams.toString()
    return request<{ data: QuoteRequestRecord[] }>(`/api/v1/admin/quotes${qs ? `?${qs}` : ''}`)
  },
  updateAdminQuote: (
    id: number,
    data: Partial<
      Pick<
        QuoteRequestRecord,
        'status' | 'quoted_amount_usd' | 'scheduled_visit_at' | 'admin_notes' | 'estimated_depth_meters'
      >
    >,
  ) =>
    request<{ message: string; data: QuoteRequestRecord }>(`/api/v1/admin/quotes/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteAdminQuote: (id: number) =>
    request<{ message: string }>(`/api/v1/admin/quotes/${id}`, {
      method: 'DELETE',
    }),

  // Inquiries
  getAdminInquiries: () => request<{ data: ContactInquiryRecord[] }>('/api/v1/admin/inquiries'),
  updateAdminInquiry: (id: number, data: { status?: string; admin_notes?: string }) =>
    request<{ message: string; data: ContactInquiryRecord }>(`/api/v1/admin/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteAdminInquiry: (id: number) =>
    request<{ message: string }>(`/api/v1/admin/inquiries/${id}`, {
      method: 'DELETE',
    }),

  // Services
  getAdminServices: () => request<{ data: ServiceItem[] }>('/api/v1/admin/services'),
  createAdminService: (data: Partial<ServiceItem>) =>
    request<{ message: string; data: ServiceItem }>('/api/v1/admin/services', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateAdminService: (id: number, data: Partial<ServiceItem>) =>
    request<{ message: string; data: ServiceItem }>(`/api/v1/admin/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteAdminService: (id: number) =>
    request<{ message: string }>(`/api/v1/admin/services/${id}`, {
      method: 'DELETE',
    }),

  // Estimator Packages
  getAdminPackages: () => request<{ data: EstimatorPackage[] }>('/api/v1/admin/estimator-packages'),
  createAdminPackage: (data: Partial<EstimatorPackage>) =>
    request<{ message: string; data: EstimatorPackage }>('/api/v1/admin/estimator-packages', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateAdminPackage: (id: number, data: Partial<EstimatorPackage>) =>
    request<{ message: string; data: EstimatorPackage }>(`/api/v1/admin/estimator-packages/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteAdminPackage: (id: number) =>
    request<{ message: string }>(`/api/v1/admin/estimator-packages/${id}`, {
      method: 'DELETE',
    }),

  // Projects (supports multipart FormData for direct image uploads)
  getAdminProjects: () => request<{ data: ProjectItem[] }>('/api/v1/admin/projects'),
  createAdminProject: (formData: FormData) =>
    request<{ message: string; data: ProjectItem }>('/api/v1/admin/projects', {
      method: 'POST',
      body: formData,
    }),
  updateAdminProject: (id: number, formData: FormData) =>
    request<{ message: string; data: ProjectItem }>(`/api/v1/admin/projects/${id}`, {
      method: 'POST',
      body: formData,
    }),
  deleteAdminProject: (id: number) =>
    request<{ message: string }>(`/api/v1/admin/projects/${id}`, {
      method: 'DELETE',
    }),

  // Testimonials
  getAdminTestimonials: () => request<{ data: TestimonialItem[] }>('/api/v1/admin/testimonials'),
  createAdminTestimonial: (data: Partial<TestimonialItem>) =>
    request<{ message: string; data: TestimonialItem }>('/api/v1/admin/testimonials', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateAdminTestimonial: (id: number, data: Partial<TestimonialItem>) =>
    request<{ message: string; data: TestimonialItem }>(`/api/v1/admin/testimonials/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteAdminTestimonial: (id: number) =>
    request<{ message: string }>(`/api/v1/admin/testimonials/${id}`, {
      method: 'DELETE',
    }),

  // Settings
  getAdminSettings: () => request<{ data: CompanySettings }>('/api/v1/admin/settings'),
  updateAdminSettings: (settings: Record<string, string>) =>
    request<{ message: string; data: CompanySettings }>('/api/v1/admin/settings', {
      method: 'PUT',
      body: JSON.stringify({ settings }),
    }),
}
