import { useCallback, useEffect, useState, type FormEvent } from 'react'
import {
  CloseIcon,
  EditIcon,
  PhoneCallIcon,
  PlusIcon,
  TrashIcon,
  WaterDropIcon,
  WhatsAppIcon,
} from '../components/Icons'
import {
  api,
  buildWhatsAppLink,
  resolveAssetUrl,
  setStoredAdminToken,
} from '../lib/api'
import { Link, useRouter } from '../lib/router'
import type {
  AdminOverviewData,
  AdminUser,
  CompanySettings,
  ContactInquiryRecord,
  EstimatorCategory,
  EstimatorPackage,
  ProjectCategory,
  ProjectItem,
  QuoteRequestRecord,
  QuoteStatus,
  ServiceCategory,
  ServiceItem,
  TestimonialItem,
} from '../types/api'

type AdminTab =
  | 'overview'
  | 'quotes'
  | 'inquiries'
  | 'services'
  | 'projects'
  | 'testimonials'
  | 'settings'

const QUOTE_STATUS_OPTIONS: Array<{ value: QuoteStatus; label: string }> = [
  { value: 'new', label: 'New Request' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'site_visit_scheduled', label: 'Site Visit Scheduled' },
  { value: 'quoted', label: 'Formal Quote Sent' },
  { value: 'approved', label: 'Approved / Mobilizing' },
  { value: 'completed', label: 'Completed On Site' },
  { value: 'cancelled', label: 'Cancelled' },
]

interface AdminDashboardPageProps {
  user: AdminUser
  provinces: string[]
  onLogout: () => void
  onPublicContentChanged: () => void
}

export function AdminDashboardPage({
  user,
  provinces,
  onLogout,
  onPublicContentChanged,
}: AdminDashboardPageProps) {
  const { navigate } = useRouter()
  const [tab, setTab] = useState<AdminTab>('overview')
  const [toast, setToast] = useState<string | null>(null)
  const [errorBanner, setErrorBanner] = useState<string | null>(null)

  // Overview state
  const [overview, setOverview] = useState<AdminOverviewData | null>(null)

  // Quotes state
  const [quotes, setQuotes] = useState<QuoteRequestRecord[]>([])
  const [quoteStatusFilter, setQuoteStatusFilter] = useState('all')
  const [quoteCategoryFilter, setQuoteCategoryFilter] = useState('all')
  const [quoteSearch, setQuoteSearch] = useState('')
  const [editingQuote, setEditingQuote] = useState<QuoteRequestRecord | null>(null)
  const [qStatus, setQStatus] = useState<QuoteStatus>('new')
  const [qAmount, setQAmount] = useState('')
  const [qVisitAt, setQVisitAt] = useState('')
  const [qAdminNotes, setQAdminNotes] = useState('')
  const [savingQuote, setSavingQuote] = useState(false)

  // Inquiries state
  const [inquiries, setInquiries] = useState<ContactInquiryRecord[]>([])

  // Services & Estimator Packages state
  const [services, setServices] = useState<ServiceItem[]>([])
  const [packages, setPackages] = useState<EstimatorPackage[]>([])
  const [serviceModalOpen, setServiceModalOpen] = useState(false)
  const [editingService, setEditingService] = useState<ServiceItem | null>(null)
  const [svcCategory, setSvcCategory] = useState<ServiceCategory>('borehole')
  const [svcTitle, setSvcTitle] = useState('')
  const [svcShortDesc, setSvcShortDesc] = useState('')
  const [svcFullDesc, setSvcFullDesc] = useState('')
  const [svcFeaturesText, setSvcFeaturesText] = useState('')
  const [svcPrice, setSvcPrice] = useState('')
  const [svcPriceUnit, setSvcPriceUnit] = useState('')
  const [svcActive, setSvcActive] = useState(true)

  const [packageModalOpen, setPackageModalOpen] = useState(false)
  const [editingPkg, setEditingPkg] = useState<EstimatorPackage | null>(null)
  const [pkgCategory, setPkgCategory] = useState<EstimatorCategory>('solar')
  const [pkgName, setPkgName] = useState('')
  const [pkgSubtitle, setPkgSubtitle] = useState('')
  const [pkgCapacityLabel, setPkgCapacityLabel] = useState('')
  const [pkgIncludedText, setPkgIncludedText] = useState('')
  const [pkgBasePrice, setPkgBasePrice] = useState('')
  const [pkgMeterRate, setPkgMeterRate] = useState('')
  const [pkgDefaultDepth, setPkgDefaultDepth] = useState('')
  const [pkgMinDepth, setPkgMinDepth] = useState('')
  const [pkgMaxDepth, setPkgMaxDepth] = useState('')
  const [pkgBadge, setPkgBadge] = useState('')
  const [pkgSortOrder, setPkgSortOrder] = useState('')
  const [pkgImageFile, setPkgImageFile] = useState<File | null>(null)
  const [pkgRemoveImage, setPkgRemoveImage] = useState(false)
  const [pkgActive, setPkgActive] = useState(true)
  const [savingPkg, setSavingPkg] = useState(false)

  // Projects state
  const [projects, setProjects] = useState<ProjectItem[]>([])
  const [projectModalOpen, setProjectModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null)
  const [prjTitle, setPrjTitle] = useState('')
  const [prjCategory, setPrjCategory] = useState<ProjectCategory>('borehole')
  const [prjLocation, setPrjLocation] = useState('')
  const [prjProvince, setPrjProvince] = useState(provinces[0] ?? 'Harare')
  const [prjClientType, setPrjClientType] = useState('Residential')
  const [prjDepth, setPrjDepth] = useState('')
  const [prjYield, setPrjYield] = useState('')
  const [prjSolarCap, setPrjSolarCap] = useState('')
  const [prjSummary, setPrjSummary] = useState('')
  const [prjDate, setPrjDate] = useState('')
  const [prjImageFile, setPrjImageFile] = useState<File | null>(null)
  const [prjPublished, setPrjPublished] = useState(true)

  // Testimonials state
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([])
  const [tName, setTName] = useState('')
  const [tRole, setTRole] = useState('')
  const [tLocation, setTLocation] = useState('')
  const [tQuote, setTQuote] = useState('')

  // Settings & Password state
  const [settingsForm, setSettingsForm] = useState<CompanySettings | null>(null)
  const [curPass, setCurPass] = useState('')
  const [newPass, setNewPass] = useState('')
  const [confirmPass, setConfirmPass] = useState('')

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 3500)
  }

  const loadOverview = useCallback(async () => {
    try {
      const res = await api.getAdminOverview()
      setOverview(res)
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Failed to load dashboard overview.')
    }
  }, [])

  const loadQuotes = useCallback(async () => {
    try {
      const res = await api.getAdminQuotes({
        status: quoteStatusFilter,
        service_category: quoteCategoryFilter,
        search: quoteSearch,
      })
      setQuotes(res.data)
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Failed to load quotes.')
    }
  }, [quoteStatusFilter, quoteCategoryFilter, quoteSearch])

  const loadInquiries = useCallback(async () => {
    const res = await api.getAdminInquiries()
    setInquiries(res.data)
  }, [])

  const loadServicesAndPackages = useCallback(async () => {
    const [svcRes, pkgRes] = await Promise.all([
      api.getAdminServices(),
      api.getAdminPackages(),
    ])
    setServices(svcRes.data)
    setPackages(pkgRes.data)
  }, [])

  const loadProjects = useCallback(async () => {
    const res = await api.getAdminProjects()
    setProjects(res.data)
  }, [])

  const loadTestimonials = useCallback(async () => {
    const res = await api.getAdminTestimonials()
    setTestimonials(res.data)
  }, [])

  const loadSettings = useCallback(async () => {
    const res = await api.getAdminSettings()
    setSettingsForm(res.data)
  }, [])

  useEffect(() => {
    setErrorBanner(null)
    if (tab === 'overview') void loadOverview()
    if (tab === 'quotes') void loadQuotes()
    if (tab === 'inquiries') void loadInquiries()
    if (tab === 'services') void loadServicesAndPackages()
    if (tab === 'projects') void loadProjects()
    if (tab === 'testimonials') void loadTestimonials()
    if (tab === 'settings') void loadSettings()
  }, [
    tab,
    loadOverview,
    loadQuotes,
    loadInquiries,
    loadServicesAndPackages,
    loadProjects,
    loadTestimonials,
    loadSettings,
  ])

  const handleSignOut = async () => {
    try {
      await api.logout()
    } catch {
      // Ignore network error on logout
    }
    setStoredAdminToken(null)
    onLogout()
    navigate('/admin/login', { replace: true })
  }

  const openQuoteEditor = (quote: QuoteRequestRecord) => {
    setEditingQuote(quote)
    setQStatus(quote.status)
    setQAmount(quote.quoted_amount_usd !== null ? String(quote.quoted_amount_usd) : '')
    setQVisitAt(
      quote.scheduled_visit_at ? quote.scheduled_visit_at.slice(0, 16) : '',
    )
    setQAdminNotes(quote.admin_notes ?? '')
  }

  const handleSaveQuote = async (e: FormEvent) => {
    e.preventDefault()
    if (!editingQuote) return
    setSavingQuote(true)
    try {
      await api.updateAdminQuote(editingQuote.id, {
        status: qStatus,
        quoted_amount_usd: qAmount ? Number(qAmount) : null,
        scheduled_visit_at: qVisitAt || null,
        admin_notes: qAdminNotes || null,
      })
      showToast(`Quote ${editingQuote.reference_code} updated.`)
      setEditingQuote(null)
      await Promise.all([loadQuotes(), loadOverview()])
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Could not update quote.')
    } finally {
      setSavingQuote(false)
    }
  }

  const handleDeleteQuote = async (id: number) => {
    if (!window.confirm('Delete this quote request permanently?')) return
    await api.deleteAdminQuote(id)
    showToast('Quote deleted.')
    setEditingQuote(null)
    await Promise.all([loadQuotes(), loadOverview()])
  }

  const openServiceModal = (svc?: ServiceItem) => {
    if (svc) {
      setEditingService(svc)
      setSvcCategory(svc.category)
      setSvcTitle(svc.title)
      setSvcShortDesc(svc.short_description)
      setSvcFullDesc(svc.full_description)
      setSvcFeaturesText((svc.features ?? []).join('\n'))
      setSvcPrice(svc.starting_price_usd !== null ? String(svc.starting_price_usd) : '')
      setSvcPriceUnit(svc.price_unit ?? '')
      setSvcActive(svc.is_active)
    } else {
      setEditingService(null)
      setSvcCategory('borehole')
      setSvcTitle('')
      setSvcShortDesc('')
      setSvcFullDesc('')
      setSvcFeaturesText('')
      setSvcPrice('')
      setSvcPriceUnit('')
      setSvcActive(true)
    }
    setServiceModalOpen(true)
  }

  const handleSaveService = async (e: FormEvent) => {
    e.preventDefault()
    const payload: Partial<ServiceItem> = {
      category: svcCategory,
      title: svcTitle.trim(),
      short_description: svcShortDesc.trim(),
      full_description: svcFullDesc.trim(),
      features: svcFeaturesText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      starting_price_usd: svcPrice ? Number(svcPrice) : null,
      price_unit: svcPriceUnit.trim() || null,
      is_active: svcActive,
    }

    if (editingService) {
      await api.updateAdminService(editingService.id, payload)
      showToast('Service updated.')
    } else {
      await api.createAdminService(payload)
      showToast('New service created.')
    }
    setServiceModalOpen(false)
    await loadServicesAndPackages()
    onPublicContentChanged()
  }

  const openPackageModal = (pkg?: EstimatorPackage) => {
    if (pkg) {
      setEditingPkg(pkg)
      setPkgCategory(pkg.category)
      setPkgName(pkg.name)
      setPkgSubtitle(pkg.subtitle ?? '')
      setPkgCapacityLabel(pkg.system_capacity_label ?? '')
      setPkgIncludedText((pkg.included_items ?? []).join('\n'))
      setPkgBasePrice(String(pkg.base_price_usd))
      setPkgMeterRate(pkg.per_meter_rate_usd !== null ? String(pkg.per_meter_rate_usd) : '')
      setPkgDefaultDepth(pkg.default_depth_meters !== null ? String(pkg.default_depth_meters) : '')
      setPkgMinDepth(pkg.min_depth_meters !== null ? String(pkg.min_depth_meters) : '')
      setPkgMaxDepth(pkg.max_depth_meters !== null ? String(pkg.max_depth_meters) : '')
      setPkgBadge(pkg.badge_text ?? '')
      setPkgSortOrder(String(pkg.sort_order))
      setPkgActive(pkg.is_active)
    } else {
      setEditingPkg(null)
      setPkgCategory('solar')
      setPkgName('')
      setPkgSubtitle('')
      setPkgCapacityLabel('')
      setPkgIncludedText(
        [
          'Solar Panels (Tier-1 Monocrystalline)',
          'Hybrid Inverter (Deye / Sumry / Must / Growatt)',
          'Lithium Battery Storage (24V / 48V LiFePO4)',
          'Complete Roof Mounting Kit, Rails & Brackets',
          'Protection Equipment (DC & AC Breakers, Surge Protection, Changeover Switch)',
          'Professional Installation & After-Sales Support',
        ].join('\n'),
      )
      setPkgBasePrice('')
      setPkgMeterRate('')
      setPkgDefaultDepth('')
      setPkgMinDepth('')
      setPkgMaxDepth('')
      setPkgBadge('')
      setPkgSortOrder(String(packages.length + 1))
      setPkgActive(true)
    }
    setPkgImageFile(null)
    setPkgRemoveImage(false)
    setPackageModalOpen(true)
  }

  const handleSavePackage = async (e: FormEvent) => {
    e.preventDefault()
    setSavingPkg(true)
    try {
      const fd = new FormData()
      fd.append('category', pkgCategory)
      fd.append('name', pkgName.trim())
      fd.append('subtitle', pkgSubtitle.trim())
      fd.append('system_capacity_label', pkgCapacityLabel.trim())
      fd.append('base_price_usd', pkgBasePrice)
      fd.append('badge_text', pkgBadge.trim())
      fd.append('sort_order', pkgSortOrder)
      fd.append('is_active', pkgActive ? '1' : '0')
      fd.append(
        'included_items',
        JSON.stringify(
          pkgIncludedText
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean),
        ),
      )

      if (pkgCategory !== 'solar') {
        fd.append('per_meter_rate_usd', pkgMeterRate)
        fd.append('default_depth_meters', pkgDefaultDepth)
        fd.append('min_depth_meters', pkgMinDepth)
        fd.append('max_depth_meters', pkgMaxDepth)
      } else {
        fd.append('per_meter_rate_usd', '')
        fd.append('default_depth_meters', '')
        fd.append('min_depth_meters', '')
        fd.append('max_depth_meters', '')
      }

      if (pkgRemoveImage) {
        fd.append('remove_image', '1')
      }
      if (pkgImageFile) {
        fd.append('image', pkgImageFile)
      }

      if (editingPkg) {
        await api.updateAdminPackage(editingPkg.id, fd)
        showToast(`Package "${pkgName}" updated.`)
      } else {
        await api.createAdminPackage(fd)
        showToast(`Package "${pkgName}" created.`)
      }

      setPackageModalOpen(false)
      setEditingPkg(null)
      await loadServicesAndPackages()
      onPublicContentChanged()
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Could not save package.')
    } finally {
      setSavingPkg(false)
    }
  }

  const openProjectModal = (prj?: ProjectItem) => {
    if (prj) {
      setEditingProject(prj)
      setPrjTitle(prj.title)
      setPrjCategory(prj.category)
      setPrjLocation(prj.location)
      setPrjProvince(prj.province)
      setPrjClientType(prj.client_type)
      setPrjDepth(prj.depth_meters ? String(prj.depth_meters) : '')
      setPrjYield(prj.yield_lph ? String(prj.yield_lph) : '')
      setPrjSolarCap(prj.solar_capacity ?? '')
      setPrjSummary(prj.summary)
      setPrjDate(prj.completed_date ?? '')
      setPrjPublished(prj.is_published)
    } else {
      setEditingProject(null)
      setPrjTitle('')
      setPrjCategory('borehole')
      setPrjLocation('')
      setPrjProvince(provinces[0] ?? 'Harare')
      setPrjClientType('Residential')
      setPrjDepth('')
      setPrjYield('')
      setPrjSolarCap('')
      setPrjSummary('')
      setPrjDate(new Date().toISOString().slice(0, 10))
      setPrjPublished(true)
    }
    setPrjImageFile(null)
    setProjectModalOpen(true)
  }

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault()
    const fd = new FormData()
    fd.append('title', prjTitle.trim())
    fd.append('category', prjCategory)
    fd.append('location', prjLocation.trim())
    fd.append('province', prjProvince)
    fd.append('client_type', prjClientType)
    if (prjDepth) fd.append('depth_meters', prjDepth)
    if (prjYield) fd.append('yield_lph', prjYield)
    if (prjSolarCap) fd.append('solar_capacity', prjSolarCap.trim())
    fd.append('summary', prjSummary.trim())
    if (prjDate) fd.append('completed_date', prjDate)
    fd.append('is_published', prjPublished ? '1' : '0')
    fd.append('is_featured', '1')
    if (prjImageFile) {
      fd.append('image', prjImageFile)
    }

    if (editingProject) {
      await api.updateAdminProject(editingProject.id, fd)
      showToast('Project updated.')
    } else {
      await api.createAdminProject(fd)
      showToast('Project added to portfolio.')
    }
    setProjectModalOpen(false)
    await loadProjects()
    onPublicContentChanged()
  }

  const handleCreateTestimonial = async (e: FormEvent) => {
    e.preventDefault()
    await api.createAdminTestimonial({
      client_name: tName.trim(),
      client_role: tRole.trim() || null,
      location: tLocation.trim(),
      service_category: 'both',
      rating: 5,
      quote: tQuote.trim(),
      is_published: true,
    })
    setTName('')
    setTRole('')
    setTLocation('')
    setTQuote('')
    showToast('Testimonial published.')
    await loadTestimonials()
    onPublicContentChanged()
  }

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault()
    if (!settingsForm) return
    const res = await api.updateAdminSettings(settingsForm)
    setSettingsForm(res.data)
    showToast('Company settings updated across the website.')
    onPublicContentChanged()
  }

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault()
    try {
      const res = await api.updatePassword(curPass, newPass, confirmPass)
      showToast(res.message)
      setCurPass('')
      setNewPass('')
      setConfirmPass('')
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Password update failed.')
    }
  }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div>
          <div className="brand-logo" style={{ marginBottom: '1.75rem', padding: '0 0.35rem' }}>
            <div className="brand-emblem" style={{ width: 40, height: 40 }}>
              <span className="brand-emblem-sun" />
              <WaterDropIcon size={21} />
            </div>
            <div className="brand-text">
              <span className="brand-name" style={{ color: '#38bdf8', fontSize: '1.15rem' }}>
                VATICAN
              </span>
              <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700 }}>
                ADMIN OPERATIONS
              </span>
            </div>
          </div>

          <nav>
            {(
              [
                { id: 'overview', label: 'Executive Overview', badge: undefined },
                {
                  id: 'quotes',
                  label: 'Quotes & Site Visits',
                  badge: overview?.counts.new_quotes,
                },
                {
                  id: 'inquiries',
                  label: 'Contact Inquiries',
                  badge: overview?.counts.unread_inquiries,
                },
                { id: 'services', label: 'Services & Estimator', badge: undefined },
                { id: 'projects', label: 'Projects Portfolio', badge: undefined },
                { id: 'testimonials', label: 'Testimonials', badge: undefined },
                { id: 'settings', label: 'Settings & Security', badge: undefined },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                className={`admin-nav-btn ${tab === item.id ? 'active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span
                    style={{
                      background: 'var(--v-gold-400)',
                      color: '#0f172a',
                      fontSize: '0.72rem',
                      fontWeight: 900,
                      padding: '0.1rem 0.5rem',
                      borderRadius: 999,
                    }}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            ))}
          </nav>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f8fafc' }}>{user.name}</div>
          <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.85rem' }}>
            {user.email}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Link
              to="/"
              className="btn btn-outline-light btn-sm"
              style={{ flex: 1, fontSize: '0.78rem' }}
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="btn btn-outline-light btn-sm"
              style={{ flex: 1, fontSize: '0.78rem' }}
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="admin-main">
        {toast && (
          <div
            style={{
              background: '#15803d',
              color: '#ffffff',
              padding: '0.8rem 1.2rem',
              borderRadius: 12,
              fontWeight: 700,
              marginBottom: '1.2rem',
            }}
          >
            ✓ {toast}
          </div>
        )}

        {errorBanner && (
          <div
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              padding: '0.85rem 1.2rem',
              borderRadius: 12,
              fontWeight: 600,
              marginBottom: '1.2rem',
            }}
          >
            {errorBanner}
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {tab === 'overview' && overview && (
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.5rem',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <h1 style={{ margin: 0, fontSize: '1.65rem', fontWeight: 900 }}>
                  Operations &amp; Sales Pipeline Overview
                </h1>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--v-text-muted)' }}>
                  Real-time summary of borehole siting, drilling, and solar installation leads.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setTab('quotes')}
              >
                Manage All Quotes ({overview.counts.total_quotes})
              </button>
            </div>

            <div className="kpi-grid">
              <div className="kpi-card">
                <div className="kpi-label">New Quote Requests</div>
                <div className="kpi-value" style={{ color: 'var(--v-blue-600)' }}>
                  {overview.counts.new_quotes}
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Scheduled Site Visits</div>
                <div className="kpi-value" style={{ color: '#d97706' }}>
                  {overview.counts.scheduled_visits}
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Estimated Lead Pipeline</div>
                <div className="kpi-value">
                  ${overview.pipeline.estimated_pipeline_usd.toLocaleString()}
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Formal Quoted Value</div>
                <div className="kpi-value" style={{ color: 'var(--v-green-600)' }}>
                  ${overview.pipeline.quoted_pipeline_usd.toLocaleString()}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '1.25rem',
                marginBottom: '1.75rem',
              }}
            >
              <div className="kpi-card">
                <h3 style={{ margin: '0 0 0.85rem', fontSize: '1rem', fontWeight: 850 }}>
                  Demand by Service Pillar
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Borehole Drilling Only</span>
                    <strong>{overview.by_category.borehole} leads</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Solar System Installation Only</span>
                    <strong>{overview.by_category.solar} leads</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Turnkey Borehole + Solar Combo</span>
                    <strong>{overview.by_category.both} leads</strong>
                  </div>
                </div>
              </div>

              <div className="kpi-card">
                <h3 style={{ margin: '0 0 0.85rem', fontSize: '1rem', fontWeight: 850 }}>
                  Top Requesting Provinces
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.9rem' }}>
                  {overview.top_provinces.map((p) => (
                    <div key={p.province} style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>{p.province}</span>
                      <strong>{p.total}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <h2 style={{ fontSize: '1.15rem', fontWeight: 850, margin: '0 0 0.85rem' }}>
              Recent Free Site Consultation &amp; Quote Requests
            </h2>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Client &amp; Contact</th>
                    <th>Location</th>
                    <th>Category</th>
                    <th>Est. / Quoted</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {overview.recent_quotes.map((q) => (
                    <tr key={q.id}>
                      <td style={{ fontWeight: 800, fontFamily: 'monospace' }}>
                        {q.reference_code}
                      </td>
                      <td>
                        <div style={{ fontWeight: 750 }}>{q.customer_name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--v-text-soft)' }}>
                          {q.phone}
                        </div>
                      </td>
                      <td>
                        {q.town_or_area}, {q.province}
                      </td>
                      <td style={{ textTransform: 'capitalize' }}>{q.service_category}</td>
                      <td>
                        {q.quoted_amount_usd
                          ? `$${Number(q.quoted_amount_usd).toLocaleString()} (Quoted)`
                          : q.estimated_total_usd
                            ? `$${Number(q.estimated_total_usd).toLocaleString()} (Est.)`
                            : '—'}
                      </td>
                      <td>
                        <span className={`status-badge status-${q.status}`}>
                          {q.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => openQuoteEditor(q)}
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: QUOTES & SITE CONSULTATIONS */}
        {tab === 'quotes' && (
          <div>
            <h1 style={{ margin: '0 0 1.2rem', fontSize: '1.55rem', fontWeight: 900 }}>
              Quote Requests &amp; Free Site Consultations
            </h1>

            <div
              style={{
                display: 'flex',
                gap: '0.75rem',
                flexWrap: 'wrap',
                marginBottom: '1.25rem',
              }}
            >
              <input
                type="search"
                className="input"
                style={{ maxWidth: 280 }}
                placeholder="Search VAT-ref, client, phone, town..."
                value={quoteSearch}
                onChange={(e) => setQuoteSearch(e.target.value)}
              />
              <select
                className="select"
                style={{ maxWidth: 210 }}
                value={quoteStatusFilter}
                onChange={(e) => setQuoteStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                {QUOTE_STATUS_OPTIONS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <select
                className="select"
                style={{ maxWidth: 190 }}
                value={quoteCategoryFilter}
                onChange={(e) => setQuoteCategoryFilter(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="borehole">Borehole Only</option>
                <option value="solar">Solar Only</option>
                <option value="both">Borehole + Solar</option>
              </select>
            </div>

            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Ref Code</th>
                    <th>Client</th>
                    <th>Site Location</th>
                    <th>Requested Services</th>
                    <th>Budget / Quote</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {quotes.map((q) => (
                    <tr key={q.id}>
                      <td style={{ fontWeight: 850, fontFamily: 'monospace' }}>
                        {q.reference_code}
                        <div style={{ fontSize: '0.73rem', color: 'var(--v-text-soft)' }}>
                          {new Date(q.created_at).toLocaleDateString()}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 750 }}>{q.customer_name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--v-text-soft)' }}>
                          {q.phone}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 700 }}>{q.town_or_area}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--v-text-soft)' }}>
                          {q.province} ({q.property_type})
                        </div>
                      </td>
                      <td style={{ maxWidth: 260, fontSize: '0.83rem' }}>
                        {(q.selected_services ?? []).join(', ') || q.service_category}
                        {q.estimated_depth_meters ? ` • ${q.estimated_depth_meters}m` : ''}
                      </td>
                      <td>
                        {q.quoted_amount_usd ? (
                          <strong style={{ color: 'var(--v-green-600)' }}>
                            ${Number(q.quoted_amount_usd).toLocaleString()}
                          </strong>
                        ) : q.estimated_total_usd ? (
                          <span>Est. ${Number(q.estimated_total_usd).toLocaleString()}</span>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td>
                        <span className={`status-badge status-${q.status}`}>
                          {q.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => openQuoteEditor(q)}
                          >
                            <EditIcon size={14} />
                            Update
                          </button>
                          <a
                            href={buildWhatsAppLink(
                              q.whatsapp_number || q.phone,
                              `Hello ${q.customer_name}, this is Vatican Boreholes & Solar System regarding your consultation request *${q.reference_code}* in ${q.town_or_area}.`,
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-whatsapp btn-sm"
                            title="WhatsApp Client"
                          >
                            <WhatsAppIcon size={15} />
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {quotes.length === 0 && (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--v-text-soft)' }}>
                        No quote requests match your current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: CONTACT INQUIRIES */}
        {tab === 'inquiries' && (
          <div>
            <h1 style={{ margin: '0 0 1.2rem', fontSize: '1.55rem', fontWeight: 900 }}>
              General Contact &amp; Callback Inquiries
            </h1>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sender</th>
                    <th>Subject &amp; Message</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map((inq) => (
                    <tr key={inq.id}>
                      <td>
                        <div style={{ fontWeight: 800 }}>{inq.name}</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--v-text-soft)' }}>
                          {inq.phone}
                        </div>
                        {inq.email && (
                          <div style={{ fontSize: '0.78rem', color: 'var(--v-blue-700)' }}>
                            {inq.email}
                          </div>
                        )}
                      </td>
                      <td style={{ maxWidth: 440 }}>
                        <div style={{ fontWeight: 800 }}>{inq.subject}</div>
                        <div style={{ fontSize: '0.86rem', color: 'var(--v-text-muted)' }}>
                          {inq.message}
                        </div>
                      </td>
                      <td>
                        <select
                          className="select"
                          style={{ padding: '0.4rem 0.65rem', fontSize: '0.82rem', width: 130 }}
                          value={inq.status}
                          onChange={async (e) => {
                            await api.updateAdminInquiry(inq.id, { status: e.target.value })
                            showToast('Inquiry status updated.')
                            await loadInquiries()
                          }}
                        >
                          <option value="unread">Unread</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                        </select>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <a
                            href={buildWhatsAppLink(
                              inq.phone,
                              `Hello ${inq.name}, thank you for contacting Vatican Boreholes & Solar System regarding "${inq.subject}".`,
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-whatsapp btn-sm"
                          >
                            <WhatsAppIcon size={15} />
                            Reply
                          </a>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={async () => {
                              if (!window.confirm('Delete this inquiry?')) return
                              await api.deleteAdminInquiry(inq.id)
                              await loadInquiries()
                            }}
                          >
                            <TrashIcon size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: SERVICES & ESTIMATOR PACKAGES */}
        {tab === 'services' && (
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.2rem',
                flexWrap: 'wrap',
                gap: '0.8rem',
              }}
            >
              <h1 style={{ margin: 0, fontSize: '1.55rem', fontWeight: 900 }}>
                Services Catalog &amp; Cost Estimator Rates
              </h1>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => openServiceModal()}
              >
                <PlusIcon size={16} />
                Add New Service
              </button>
            </div>

            <div className="data-table-wrap" style={{ marginBottom: '2.25rem' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Pillar</th>
                    <th>Service Title</th>
                    <th>Guide Starting Price</th>
                    <th>Active</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((svc) => (
                    <tr key={svc.id}>
                      <td style={{ textTransform: 'uppercase', fontWeight: 800, fontSize: '0.78rem' }}>
                        {svc.category}
                      </td>
                      <td>
                        <div style={{ fontWeight: 800 }}>{svc.title}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--v-text-soft)' }}>
                          {svc.short_description}
                        </div>
                      </td>
                      <td>
                        {svc.starting_price_usd
                          ? `$${Number(svc.starting_price_usd).toLocaleString()} (${svc.price_unit ?? ''})`
                          : 'Custom'}
                      </td>
                      <td>{svc.is_active ? 'Yes' : 'Hidden'}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => openServiceModal(svc)}
                          >
                            <EditIcon size={14} />
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={async () => {
                              if (!window.confirm(`Delete "${svc.title}"?`)) return
                              await api.deleteAdminService(svc.id)
                              await loadServicesAndPackages()
                              onPublicContentChanged()
                            }}
                          >
                            <TrashIcon size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                margin: '0 0 0.9rem',
                flexWrap: 'wrap',
                gap: '0.8rem',
              }}
            >
              <h2 style={{ fontSize: '1.25rem', fontWeight: 850, margin: 0 }}>
                Solar System Sizes &amp; Cost Estimator Packages
              </h2>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => openPackageModal()}
              >
                <PlusIcon size={16} />
                Add Solar / Estimator Package
              </button>
            </div>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Package &amp; Configuration</th>
                    <th>Price (USD)</th>
                    <th>Badge</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {packages.map((pkg) => (
                    <tr key={pkg.id}>
                      <td style={{ width: 88 }}>
                        {pkg.image_url ? (
                          <img
                            src={resolveAssetUrl(pkg.image_url)}
                            alt={pkg.name}
                            style={{
                              width: 68,
                              height: 50,
                              objectFit: 'cover',
                              borderRadius: 8,
                              border: '1px solid var(--v-border)',
                            }}
                          />
                        ) : (
                          <span
                            style={{
                              display: 'inline-block',
                              fontSize: '0.72rem',
                              color: 'var(--v-text-soft)',
                              background: '#f1f5f9',
                              padding: '0.35rem 0.55rem',
                              borderRadius: 6,
                              fontWeight: 700,
                            }}
                          >
                            No image
                          </span>
                        )}
                      </td>
                      <td>
                        <div style={{ fontWeight: 850 }}>{pkg.name}</div>
                        {pkg.system_capacity_label && (
                          <div style={{ fontSize: '0.79rem', color: 'var(--v-blue-700)', fontWeight: 700 }}>
                            {pkg.system_capacity_label}
                          </div>
                        )}
                        {pkg.subtitle && (
                          <div style={{ fontSize: '0.78rem', color: 'var(--v-text-soft)' }}>
                            {pkg.subtitle}
                          </div>
                        )}
                      </td>
                      <td style={{ fontWeight: 850 }}>
                        ${Number(pkg.base_price_usd).toLocaleString()}
                      </td>
                      <td>{pkg.badge_text ?? '—'}</td>
                      <td>{pkg.is_active ? 'Visible' : 'Hidden'}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => openPackageModal(pkg)}
                          >
                            <EditIcon size={14} />
                            Edit Details &amp; Image
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={async () => {
                              if (!window.confirm(`Delete package "${pkg.name}"?`)) return
                              await api.deleteAdminPackage(pkg.id)
                              showToast('Package deleted.')
                              await loadServicesAndPackages()
                              onPublicContentChanged()
                            }}
                          >
                            <TrashIcon size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: PORTFOLIO PROJECTS */}
        {tab === 'projects' && (
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.25rem',
              }}
            >
              <h1 style={{ margin: 0, fontSize: '1.55rem', fontWeight: 900 }}>
                Completed Projects Portfolio
              </h1>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => openProjectModal()}
              >
                <PlusIcon size={16} />
                Upload Completed Project
              </button>
            </div>

            <div className="projects-grid">
              {projects.map((p) => (
                <div key={p.id} className="project-card">
                  <div className="project-img-wrap" style={{ height: 185 }}>
                    <img src={resolveAssetUrl(p.image_url)} alt={p.title} />
                  </div>
                  <div style={{ padding: '1.15rem' }}>
                    <div style={{ fontSize: '0.76rem', color: 'var(--v-text-soft)', fontWeight: 700 }}>
                      {p.location} • {p.province}
                    </div>
                    <div style={{ fontWeight: 850, margin: '0.25rem 0 0.55rem' }}>{p.title}</div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => openProjectModal(p)}
                      >
                        <EditIcon size={14} />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={async () => {
                          if (!window.confirm(`Delete project "${p.title}"?`)) return
                          await api.deleteAdminProject(p.id)
                          await loadProjects()
                          onPublicContentChanged()
                        }}
                      >
                        <TrashIcon size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: TESTIMONIALS */}
        {tab === 'testimonials' && (
          <div>
            <h1 style={{ margin: '0 0 1.25rem', fontSize: '1.55rem', fontWeight: 900 }}>
              Customer Testimonials
            </h1>

            <form
              onSubmit={handleCreateTestimonial}
              className="form-card"
              style={{ marginBottom: '1.75rem', padding: '1.5rem' }}
            >
              <h2 style={{ margin: '0 0 0.9rem', fontSize: '1.1rem', fontWeight: 850 }}>
                Add Verified Client Testimonial
              </h2>
              <div className="form-grid-2" style={{ marginBottom: '0.9rem' }}>
                <input
                  type="text"
                  className="input"
                  placeholder="Client Name (e.g. Mr. J. Moyo)"
                  value={tName}
                  onChange={(e) => setTName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="input"
                  placeholder="Role (e.g. Farm Owner / Homeowner)"
                  value={tRole}
                  onChange={(e) => setTRole(e.target.value)}
                />
              </div>
              <div style={{ marginBottom: '0.9rem' }}>
                <input
                  type="text"
                  className="input"
                  placeholder="Location (e.g. Chihota / Harare / Gweru)"
                  value={tLocation}
                  onChange={(e) => setTLocation(e.target.value)}
                  required
                />
              </div>
              <div style={{ marginBottom: '0.9rem' }}>
                <textarea
                  rows={2}
                  className="textarea"
                  placeholder="Customer testimonial quote..."
                  value={tQuote}
                  onChange={(e) => setTQuote(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                <PlusIcon size={15} />
                Publish Testimonial
              </button>
            </form>

            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Testimonial</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {testimonials.map((t) => (
                    <tr key={t.id}>
                      <td>
                        <div style={{ fontWeight: 800 }}>{t.client_name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--v-text-soft)' }}>
                          {t.location}
                        </div>
                      </td>
                      <td style={{ fontSize: '0.88rem' }}>“{t.quote}”</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={async () => {
                            if (!window.confirm('Remove this testimonial?')) return
                            await api.deleteAdminTestimonial(t.id)
                            await loadTestimonials()
                            onPublicContentChanged()
                          }}
                        >
                          <TrashIcon size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 7: COMPANY SETTINGS & SECURITY */}
        {tab === 'settings' && settingsForm && (
          <div style={{ display: 'grid', gap: '1.75rem', maxWidth: 880 }}>
            <form onSubmit={handleSaveSettings} className="form-card">
              <h1 style={{ margin: '0 0 1.15rem', fontSize: '1.4rem', fontWeight: 900 }}>
                Company Details, Contact Numbers &amp; Banner Badges
              </h1>

              <div className="form-grid-2" style={{ marginBottom: '1rem' }}>
                <div className="field">
                  <label>Company Name</label>
                  <input
                    className="input"
                    value={settingsForm.company_name ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, company_name: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>Tagline</label>
                  <input
                    className="input"
                    value={settingsForm.tagline ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, tagline: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>Primary Phone</label>
                  <input
                    className="input"
                    value={settingsForm.phone_primary ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, phone_primary: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>Secondary Phone</label>
                  <input
                    className="input"
                    value={settingsForm.phone_secondary ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, phone_secondary: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>WhatsApp Digits (Country Code, No +)</label>
                  <input
                    className="input"
                    value={settingsForm.whatsapp_number ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, whatsapp_number: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>Official Email</label>
                  <input
                    className="input"
                    value={settingsForm.email ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, email: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>Headquarters Address</label>
                  <input
                    className="input"
                    value={settingsForm.address ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, address: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>On-Site Payment Policy Pill</label>
                  <input
                    className="input"
                    value={settingsForm.payment_policy ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, payment_policy: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>Facebook Page URL</label>
                  <input
                    className="input"
                    placeholder="https://www.facebook.com/yourpage"
                    value={settingsForm.facebook_url ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, facebook_url: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>TikTok Profile URL</label>
                  <input
                    className="input"
                    placeholder="https://www.tiktok.com/@yourhandle"
                    value={settingsForm.tiktok_url ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, tiktok_url: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>Boreholes Drilled Stat</label>
                  <input
                    className="input"
                    value={settingsForm.boreholes_drilled ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, boreholes_drilled: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label>Solar Installations Stat</label>
                  <input
                    className="input"
                    value={settingsForm.solar_installations ?? ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, solar_installations: e.target.value })
                    }
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary">
                Save Company Settings
              </button>
            </form>

            <form onSubmit={handleChangePassword} className="form-card">
              <h2 style={{ margin: '0 0 1rem', fontSize: '1.2rem', fontWeight: 850 }}>
                Change Admin Password
              </h2>
              <div className="form-grid-2" style={{ marginBottom: '1rem' }}>
                <div className="field">
                  <label>Current Password</label>
                  <input
                    type="password"
                    className="input"
                    value={curPass}
                    onChange={(e) => setCurPass(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>New Password (min 8 characters)</label>
                  <input
                    type="password"
                    minLength={8}
                    className="input"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    minLength={8}
                    className="input"
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-outline">
                Update Password
              </button>
            </form>
          </div>
        )}
      </div>

      {/* MODAL: QUOTE PIPELINE EDITOR */}
      {editingQuote && (
        <div className="modal-backdrop" onClick={() => setEditingQuote(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--v-blue-600)' }}>
                  QUOTE &amp; SITE CONSULTATION
                </div>
                <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 900 }}>
                  {editingQuote.reference_code} — {editingQuote.customer_name}
                </h2>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setEditingQuote(null)}
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div
              style={{
                background: '#f8fafc',
                border: '1px solid var(--v-border)',
                borderRadius: 12,
                padding: '1rem',
                fontSize: '0.88rem',
                marginBottom: '1.25rem',
              }}
            >
              <div>
                <strong>Location:</strong> {editingQuote.town_or_area}, {editingQuote.province} (
                {editingQuote.property_type})
              </div>
              <div>
                <strong>Phone:</strong> {editingQuote.phone}{' '}
                {editingQuote.email ? `• ${editingQuote.email}` : ''}
              </div>
              <div>
                <strong>Services:</strong>{' '}
                {(editingQuote.selected_services ?? []).join(', ') || editingQuote.service_category}
              </div>
              {editingQuote.estimated_depth_meters && (
                <div>
                  <strong>Target Depth:</strong> {editingQuote.estimated_depth_meters}m
                </div>
              )}
              {editingQuote.estimated_total_usd && (
                <div>
                  <strong>Estimator Snapshot Total:</strong> $
                  {Number(editingQuote.estimated_total_usd).toLocaleString()} USD
                </div>
              )}
              {editingQuote.notes && (
                <div style={{ marginTop: '0.45rem' }}>
                  <strong>Client Notes:</strong> {editingQuote.notes}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
              <a
                href={buildWhatsAppLink(
                  editingQuote.whatsapp_number || editingQuote.phone,
                  `Hello ${editingQuote.customer_name}, this is Vatican Boreholes & Solar System following up on your request *${editingQuote.reference_code}* (${editingQuote.town_or_area}).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <WhatsAppIcon size={16} />
                WhatsApp Client
              </a>
              <a
                href={`tel:${editingQuote.phone.replace(/\s+/g, '')}`}
                className="btn btn-outline btn-sm"
              >
                <PhoneCallIcon size={15} />
                Call {editingQuote.phone}
              </a>
            </div>

            <form onSubmit={handleSaveQuote}>
              <div className="form-grid-2" style={{ marginBottom: '1rem' }}>
                <div className="field">
                  <label>Pipeline Status</label>
                  <select
                    className="select"
                    value={qStatus}
                    onChange={(e) => setQStatus(e.target.value as QuoteStatus)}
                  >
                    {QUOTE_STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label>Formal Quoted Amount (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="input"
                    placeholder="e.g. 2850"
                    value={qAmount}
                    onChange={(e) => setQAmount(e.target.value)}
                  />
                </div>
              </div>

              <div className="field" style={{ marginBottom: '1rem' }}>
                <label>Confirmed Site Visit Date &amp; Time</label>
                <input
                  type="datetime-local"
                  className="input"
                  value={qVisitAt}
                  onChange={(e) => setQVisitAt(e.target.value)}
                />
              </div>

              <div className="field" style={{ marginBottom: '1.35rem' }}>
                <label>Internal Engineering &amp; Dispatch Notes</label>
                <textarea
                  rows={3}
                  className="textarea"
                  placeholder="Surveyor assigned, fracture depth, rig mobilization notes..."
                  value={qAdminNotes}
                  onChange={(e) => setQAdminNotes(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => handleDeleteQuote(editingQuote.id)}
                >
                  <TrashIcon size={15} />
                  Delete
                </button>
                <button type="submit" className="btn btn-primary" disabled={savingQuote}>
                  {savingQuote ? 'Saving...' : 'Save Quote Update'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: SERVICE CREATE / EDIT */}
      {serviceModalOpen && (
        <div className="modal-backdrop" onClick={() => setServiceModalOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 1rem', fontSize: '1.3rem', fontWeight: 900 }}>
              {editingService ? `Edit ${editingService.title}` : 'Create New Service'}
            </h2>
            <form onSubmit={handleSaveService} style={{ display: 'grid', gap: '0.9rem' }}>
              <div className="form-grid-2">
                <div className="field">
                  <label>Category</label>
                  <select
                    className="select"
                    value={svcCategory}
                    onChange={(e) => setSvcCategory(e.target.value as ServiceCategory)}
                  >
                    <option value="borehole">Borehole Drilling Service</option>
                    <option value="solar">Solar System Installation</option>
                  </select>
                </div>
                <div className="field">
                  <label>Service Title</label>
                  <input
                    className="input"
                    value={svcTitle}
                    onChange={(e) => setSvcTitle(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label>Short Card Summary</label>
                <input
                  className="input"
                  value={svcShortDesc}
                  onChange={(e) => setSvcShortDesc(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Full Technical Description</label>
                <textarea
                  rows={3}
                  className="textarea"
                  value={svcFullDesc}
                  onChange={(e) => setSvcFullDesc(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Key Features (One per line)</label>
                <textarea
                  rows={3}
                  className="textarea"
                  value={svcFeaturesText}
                  onChange={(e) => setSvcFeaturesText(e.target.value)}
                />
              </div>

              <div className="form-grid-2">
                <div className="field">
                  <label>Starting Guide Price (USD)</label>
                  <input
                    type="number"
                    className="input"
                    value={svcPrice}
                    onChange={(e) => setSvcPrice(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Price Unit Label</label>
                  <input
                    className="input"
                    placeholder="e.g. standard 40m package"
                    value={svcPriceUnit}
                    onChange={(e) => setSvcPriceUnit(e.target.value)}
                  />
                </div>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                <input
                  type="checkbox"
                  checked={svcActive}
                  onChange={(e) => setSvcActive(e.target.checked)}
                />
                Visible on Public Website
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setServiceModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: FULL SOLAR / ESTIMATOR PACKAGE EDITOR + IMAGE UPLOAD */}
      {packageModalOpen && (
        <div className="modal-backdrop" onClick={() => setPackageModalOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem',
              }}
            >
              <h2 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 900 }}>
                {editingPkg ? `Edit Package: ${editingPkg.name}` : 'Add Solar / Estimator Package'}
              </h2>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setPackageModalOpen(false)}
              >
                <CloseIcon size={17} />
              </button>
            </div>

            <form onSubmit={handleSavePackage} style={{ display: 'grid', gap: '0.95rem' }}>
              <div className="form-grid-2">
                <div className="field">
                  <label>Package Name *</label>
                  <input
                    className="input"
                    placeholder="e.g. 4 kVA Solar Installation Package"
                    value={pkgName}
                    onChange={(e) => setPkgName(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>Price (USD) *</label>
                  <input
                    type="number"
                    step="0.01"
                    className="input"
                    placeholder="e.g. 1650"
                    value={pkgBasePrice}
                    onChange={(e) => setPkgBasePrice(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field">
                  <label>Highlight Badge Text</label>
                  <input
                    className="input"
                    placeholder="e.g. Featured Value / Best Seller 5 kVA"
                    value={pkgBadge}
                    onChange={(e) => setPkgBadge(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Category &amp; Display Order</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 90px', gap: '0.5rem' }}>
                    <select
                      className="select"
                      value={pkgCategory}
                      onChange={(e) => setPkgCategory(e.target.value as EstimatorCategory)}
                    >
                      <option value="solar">Solar System Package</option>
                      <option value="combo">Turnkey Borehole + Solar</option>
                      <option value="borehole">Borehole Package</option>
                    </select>
                    <input
                      type="number"
                      min={0}
                      className="input"
                      placeholder="Order"
                      title="Display Order"
                      value={pkgSortOrder}
                      onChange={(e) => setPkgSortOrder(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="field">
                <label>System Configuration / Capacity Spec</label>
                <input
                  className="input"
                  placeholder="e.g. 4 kVA / 4.2 kVA Class • 5–6 × 550W Panels + 1 × 5.12kWh Lithium Battery"
                  value={pkgCapacityLabel}
                  onChange={(e) => setPkgCapacityLabel(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Short Card Description (Subtitle)</label>
                <textarea
                  rows={2}
                  className="textarea"
                  placeholder="Describe appliances and loads this system powers..."
                  value={pkgSubtitle}
                  onChange={(e) => setPkgSubtitle(e.target.value)}
                />
              </div>

              {/* Package Image Upload & Live Current Preview */}
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid var(--v-border)',
                  borderRadius: 12,
                  padding: '1rem',
                }}
              >
                <div className="field">
                  <label>Solar System Size Image (JPG, PNG, WebP — up to 5MB)</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="input"
                    onChange={(e) => {
                      setPkgImageFile(e.target.files?.[0] ?? null)
                      if (e.target.files?.[0]) setPkgRemoveImage(false)
                    }}
                  />
                </div>

                {editingPkg?.image_url && !pkgRemoveImage && !pkgImageFile && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      marginTop: '0.75rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img
                        src={resolveAssetUrl(editingPkg.image_url)}
                        alt={editingPkg.name}
                        style={{
                          width: 96,
                          height: 68,
                          objectFit: 'cover',
                          borderRadius: 8,
                          border: '1px solid var(--v-border)',
                        }}
                      />
                      <span style={{ fontSize: '0.82rem', color: 'var(--v-text-muted)', fontWeight: 600 }}>
                        Current uploaded package image
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setPkgRemoveImage(true)}
                    >
                      <TrashIcon size={14} />
                      Remove Image
                    </button>
                  </div>
                )}

                {pkgRemoveImage && (
                  <div style={{ fontSize: '0.82rem', color: '#b91c1c', fontWeight: 700, marginTop: '0.55rem' }}>
                    Current image will be removed when you click Save Package.
                  </div>
                )}
              </div>

              <div className="field">
                <label>Package Included Items (One item per line)</label>
                <textarea
                  rows={5}
                  className="textarea"
                  placeholder="One included item per line..."
                  value={pkgIncludedText}
                  onChange={(e) => setPkgIncludedText(e.target.value)}
                />
              </div>

              {pkgCategory !== 'solar' && (
                <div className="form-grid-2">
                  <div className="field">
                    <label>Extra Depth Rate per Metre (USD)</label>
                    <input
                      type="number"
                      className="input"
                      value={pkgMeterRate}
                      onChange={(e) => setPkgMeterRate(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label>Base / Default / Max Depth (Metres)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.4rem' }}>
                      <input
                        type="number"
                        className="input"
                        placeholder="Min"
                        value={pkgMinDepth}
                        onChange={(e) => setPkgMinDepth(e.target.value)}
                      />
                      <input
                        type="number"
                        className="input"
                        placeholder="Default"
                        value={pkgDefaultDepth}
                        onChange={(e) => setPkgDefaultDepth(e.target.value)}
                      />
                      <input
                        type="number"
                        className="input"
                        placeholder="Max"
                        value={pkgMaxDepth}
                        onChange={(e) => setPkgMaxDepth(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                <input
                  type="checkbox"
                  checked={pkgActive}
                  onChange={(e) => setPkgActive(e.target.checked)}
                />
                Visible on Public Cost Estimator Page
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setPackageModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={savingPkg}>
                  {savingPkg ? 'Saving Package...' : 'Save Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: PORTFOLIO PROJECT UPLOAD / EDIT */}
      {projectModalOpen && (
        <div className="modal-backdrop" onClick={() => setProjectModalOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 1rem', fontSize: '1.3rem', fontWeight: 900 }}>
              {editingProject ? 'Edit Portfolio Project' : 'Upload Completed Project'}
            </h2>
            <form onSubmit={handleSaveProject} style={{ display: 'grid', gap: '0.9rem' }}>
              <div className="field">
                <label>Project Title *</label>
                <input
                  className="input"
                  placeholder="e.g. 65m Homestead Borehole & Solar Pump"
                  value={prjTitle}
                  onChange={(e) => setPrjTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="field">
                  <label>Category</label>
                  <select
                    className="select"
                    value={prjCategory}
                    onChange={(e) => setPrjCategory(e.target.value as ProjectCategory)}
                  >
                    <option value="borehole">Borehole Drilling</option>
                    <option value="solar_pumping">Solar Pumping</option>
                    <option value="home_solar">Home &amp; Office Solar</option>
                    <option value="tank_installation">Tank Installation</option>
                  </select>
                </div>
                <div className="field">
                  <label>Client Type</label>
                  <input
                    className="input"
                    value={prjClientType}
                    onChange={(e) => setPrjClientType(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Province</label>
                  <select
                    className="select"
                    value={prjProvince}
                    onChange={(e) => setPrjProvince(e.target.value)}
                  >
                    {provinces.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Town / Area *</label>
                  <input
                    className="input"
                    placeholder="e.g. Chihota / Marondera"
                    value={prjLocation}
                    onChange={(e) => setPrjLocation(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field">
                  <label>Drilled Depth (Metres)</label>
                  <input
                    type="number"
                    className="input"
                    value={prjDepth}
                    onChange={(e) => setPrjDepth(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Yield (Litres/Hour)</label>
                  <input
                    type="number"
                    className="input"
                    value={prjYield}
                    onChange={(e) => setPrjYield(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Solar / Pump Capacity Spec</label>
                  <input
                    className="input"
                    placeholder="e.g. 5kVA Hybrid / 1.5HP Solar Pump"
                    value={prjSolarCap}
                    onChange={(e) => setPrjSolarCap(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Completion Date</label>
                  <input
                    type="date"
                    className="input"
                    value={prjDate}
                    onChange={(e) => setPrjDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label>Project Photo (JPG, PNG, WebP — up to 5MB)</label>
                <input
                  type="file"
                  accept="image/*"
                  className="input"
                  onChange={(e) => setPrjImageFile(e.target.files?.[0] ?? null)}
                />
              </div>

              <div className="field">
                <label>Project Summary *</label>
                <textarea
                  rows={3}
                  className="textarea"
                  value={prjSummary}
                  onChange={(e) => setPrjSummary(e.target.value)}
                  required
                />
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                <input
                  type="checkbox"
                  checked={prjPublished}
                  onChange={(e) => setPrjPublished(e.target.checked)}
                />
                Published on Website
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setProjectModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
