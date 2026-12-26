import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  PhoneCallIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from '../components/Icons'
import { api, buildWhatsAppLink } from '../lib/api'
import { Link, useRouter } from '../lib/router'
import type {
  BootstrapPayload,
  EstimatorSnapshot,
  PropertyType,
  QuoteServiceCategory,
  QuoteSubmissionResponse,
} from '../types/api'

export function QuotePage({ data }: { data: BootstrapPayload }) {
  const { query, navState } = useRouter()

  const incomingEstimate = useMemo<EstimatorSnapshot | null>(() => {
    const stateObj = navState as { estimatorSnapshot?: EstimatorSnapshot } | null
    return stateObj?.estimatorSnapshot ?? null
  }, [navState])

  const queryCategory = query.get('category')
  const queryService = query.get('service')

  const initialCategory: QuoteServiceCategory = useMemo(() => {
    if (incomingEstimate) {
      if (incomingEstimate.category === 'combo') return 'both'
      return incomingEstimate.category
    }
    if (queryCategory === 'borehole' || queryCategory === 'solar' || queryCategory === 'both') {
      return queryCategory
    }
    return 'both'
  }, [incomingEstimate, queryCategory])

  const [estimatorSnapshot, setEstimatorSnapshot] = useState<EstimatorSnapshot | null>(
    incomingEstimate,
  )
  const [serviceCategory, setServiceCategory] = useState<QuoteServiceCategory>(initialCategory)
  const [selectedServices, setSelectedServices] = useState<string[]>(() => {
    if (queryService) return [queryService]
    if (incomingEstimate) {
      if (incomingEstimate.category === 'borehole') {
        return ['Geophysical Surveys', 'Borehole Drilling & Casing']
      }
      if (incomingEstimate.category === 'solar') {
        return ['Home & Office Solar Solutions']
      }
      return [
        'Geophysical Surveys',
        'Borehole Drilling & Casing',
        'Solar Pumping Systems',
        'Tank Installation',
      ]
    }
    return ['Geophysical Surveys', 'Borehole Drilling & Casing']
  })

  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [whatsappNumber, setWhatsappNumber] = useState('')
  const [email, setEmail] = useState('')
  const [province, setProvince] = useState(data.provinces[0] ?? 'Harare')
  const [townOrArea, setTownOrArea] = useState('')
  const [propertyType, setPropertyType] = useState<PropertyType>('residential')
  const [preferredVisitDate, setPreferredVisitDate] = useState('')
  const [estimatedDepth, setEstimatedDepth] = useState<string>(
    incomingEstimate?.depth_meters ? String(incomingEstimate.depth_meters) : '',
  )
  const [solarPreference, setSolarPreference] = useState(
    incomingEstimate?.category === 'solar' ? incomingEstimate.package_name : '',
  )
  const [notes, setNotes] = useState('')
  const [requestFreeConsultation, setRequestFreeConsultation] = useState(true)
  const [paymentAck, setPaymentAck] = useState(true)

  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState<QuoteSubmissionResponse | null>(null)

  useEffect(() => {
    if (queryService && !selectedServices.includes(queryService)) {
      setSelectedServices((prev) => [...prev, queryService])
    }
  }, [queryService, selectedServices])

  const visibleServices = useMemo(() => {
    if (serviceCategory === 'both') return data.services
    return data.services.filter((s) => s.category === serviceCategory)
  }, [data.services, serviceCategory])

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title],
    )
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)

    if (!customerName.trim() || !phone.trim() || !townOrArea.trim()) {
      setErrorMsg('Please enter your full name, phone number, and site town/area.')
      return
    }

    setSubmitting(true)
    try {
      const response = await api.submitQuote({
        customer_name: customerName.trim(),
        phone: phone.trim(),
        whatsapp_number: whatsappNumber.trim() || phone.trim(),
        email: email.trim() || undefined,
        province,
        town_or_area: townOrArea.trim(),
        property_type: propertyType,
        service_category: serviceCategory,
        selected_services: selectedServices,
        preferred_visit_date: preferredVisitDate || undefined,
        request_free_consultation: requestFreeConsultation,
        estimated_depth_meters: estimatedDepth ? Number(estimatedDepth) : null,
        solar_preference: solarPreference.trim() || undefined,
        estimator_snapshot: estimatorSnapshot,
        estimated_total_usd: estimatorSnapshot?.estimated_total_usd ?? null,
        notes: notes.trim() || undefined,
        payment_acknowledgment: paymentAck,
      })
      setSubmitted(response)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not reach the server. You can also send your request directly via WhatsApp below.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="form-card" style={{ textAlign: 'center', padding: '2.75rem 2rem' }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'var(--v-green-100)',
                color: 'var(--v-green-600)',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 1.2rem',
              }}
            >
              <CheckCircleIcon size={34} />
            </div>

            <span className="onsite-pill" style={{ marginBottom: '0.85rem' }}>
              {data.settings.payment_policy}
            </span>

            <h1 style={{ fontSize: '1.95rem', fontWeight: 900, margin: '0.35rem 0 0.65rem' }}>
              Consultation &amp; Quote Request Received!
            </h1>
            <p style={{ color: 'var(--v-text-muted)', marginBottom: '1.5rem' }}>
              {submitted.message}
            </p>

            <div
              style={{
                background: 'var(--v-blue-50)',
                border: '2px dashed var(--v-blue-600)',
                borderRadius: 16,
                padding: '1.25rem',
                marginBottom: '1.75rem',
              }}
            >
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: 'var(--v-blue-700)',
                }}
              >
                Your Tracking Reference Code
              </div>
              <div
                style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                  color: 'var(--v-navy-900)',
                  fontFamily: 'ui-monospace, Consolas, monospace',
                }}
              >
                {submitted.reference_code}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--v-text-soft)', marginTop: '0.25rem' }}>
                Save this reference code to track your site visit and formal quotation status.
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '0.85rem',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <a
                href={submitted.whatsapp_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <WhatsAppIcon size={19} />
                Fast-Track on WhatsApp Now
              </a>
              <Link
                to={`/track?ref=${encodeURIComponent(submitted.reference_code)}`}
                className="btn btn-primary btn-lg"
              >
                Track Quote Status
                <ArrowRightIcon size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const fallbackDirectWaUrl = buildWhatsAppLink(
    data.settings.whatsapp_number,
    `Hello ${data.settings.company_name}! I want to book a Free Site Consultation.\nName: ${customerName || 'Client'}\nArea: ${townOrArea || province}\nServices: ${selectedServices.join(', ') || serviceCategory}`,
  )

  return (
    <>
      <section className="section-dark" style={{ padding: '3.25rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 760 }}>
          <span className="onsite-pill" style={{ marginBottom: '0.9rem' }}>
            <ShieldCheckIcon size={14} />
            {data.settings.payment_policy}
          </span>
          <h1 className="section-title" style={{ color: '#ffffff' }}>
            Book Your Free Site Consultation &amp; Quote
          </h1>
          <p className="section-subtitle">
            Tell us your site location in Zimbabwe and the borehole or solar services you need. Our
            technical team will arrange your site assessment promptly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 940 }}>
          {estimatorSnapshot && (
            <div
              style={{
                background: 'linear-gradient(135deg, #082f49 0%, #0284c7 100%)',
                color: '#ffffff',
                borderRadius: 18,
                padding: '1.35rem 1.6rem',
                marginBottom: '1.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#fde047', textTransform: 'uppercase' }}>
                  Attached Cost Estimator Configuration
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 850, margin: '0.2rem 0' }}>
                  {estimatorSnapshot.package_name}
                  {estimatorSnapshot.depth_meters ? ` (${estimatorSnapshot.depth_meters}m)` : ''}
                </div>
                {estimatorSnapshot.selected_addons.length > 0 && (
                  <div style={{ fontSize: '0.84rem', color: '#e0f2fe' }}>
                    Add-ons: {estimatorSnapshot.selected_addons.map((a) => a.label).join(', ')}
                  </div>
                )}
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.55rem', fontWeight: 900, color: '#facc15' }}>
                  ${estimatorSnapshot.estimated_total_usd.toLocaleString()} USD
                </div>
                <button
                  type="button"
                  onClick={() => setEstimatorSnapshot(null)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#bae6fd',
                    textDecoration: 'underline',
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Remove attached estimate
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-card">
            {errorMsg && (
              <div
                style={{
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#b91c1c',
                  padding: '0.9rem 1.1rem',
                  borderRadius: 12,
                  marginBottom: '1.4rem',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                }}
              >
                {errorMsg}
              </div>
            )}

            {/* 1. Service Pillar & Checklist */}
            <h2 style={{ fontSize: '1.2rem', fontWeight: 850, margin: '0 0 1rem' }}>
              1. Which Services Do You Need?
            </h2>

            <div className="pillar-tabs" style={{ marginBottom: '1.2rem' }}>
              {(
                [
                  { key: 'both', label: 'Borehole + Solar' },
                  { key: 'borehole', label: 'Borehole Drilling Only' },
                  { key: 'solar', label: 'Solar System Only' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  className={`pillar-tab ${serviceCategory === opt.key ? 'active' : ''}`}
                  onClick={() => setServiceCategory(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="service-checkbox-grid" style={{ marginBottom: '2rem' }}>
              {visibleServices.map((svc) => {
                const isChecked = selectedServices.includes(svc.title)
                return (
                  <label
                    key={svc.id}
                    className={`service-check-pill ${isChecked ? 'checked' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleService(svc.title)}
                      style={{ accentColor: 'var(--v-blue-600)', width: 16, height: 16 }}
                    />
                    <span>{svc.title}</span>
                  </label>
                )
              })}
            </div>

            {/* 2. Site Location in Zimbabwe */}
            <h2 style={{ fontSize: '1.2rem', fontWeight: 850, margin: '0 0 1rem' }}>
              2. Site Location &amp; Property Details
            </h2>
            <div className="form-grid-2" style={{ marginBottom: '1.15rem' }}>
              <div className="field">
                <label htmlFor="q-province">Province in Zimbabwe *</label>
                <select
                  id="q-province"
                  className="select"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  required
                >
                  {data.provinces.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="q-town">Town, Suburb, Growth Point or Plot Area *</label>
                <input
                  id="q-town"
                  type="text"
                  className="input"
                  placeholder="e.g. Chihota, Ruwa, Marondera, Borrowdale..."
                  value={townOrArea}
                  onChange={(e) => setTownOrArea(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="q-proptype">Property Type *</label>
                <select
                  id="q-proptype"
                  className="select"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                >
                  <option value="residential">Residential Home / Stand</option>
                  <option value="farm_plot">Agricultural Plot / Farm</option>
                  <option value="commercial">Commercial / Office / Business Centre</option>
                  <option value="institution">School / Clinic / Church / Institution</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="q-visitdate">Preferred Site Consultation Date</label>
                <input
                  id="q-visitdate"
                  type="date"
                  className="input"
                  value={preferredVisitDate}
                  onChange={(e) => setPreferredVisitDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-grid-2" style={{ marginBottom: '2rem' }}>
              {serviceCategory !== 'solar' && (
                <div className="field">
                  <label htmlFor="q-depth">Estimated Borehole Depth (Metres, if known)</label>
                  <input
                    id="q-depth"
                    type="number"
                    min={20}
                    max={250}
                    className="input"
                    placeholder="e.g. 50 (Leave blank if siting survey needed)"
                    value={estimatedDepth}
                    onChange={(e) => setEstimatedDepth(e.target.value)}
                  />
                </div>
              )}

              {serviceCategory !== 'borehole' && (
                <div className="field">
                  <label htmlFor="q-solar">Solar System Size / Load Preference</label>
                  <input
                    id="q-solar"
                    type="text"
                    className="input"
                    placeholder="e.g. Solar Borehole Pump, 3.5kVA or 5kVA Home Hybrid..."
                    value={solarPreference}
                    onChange={(e) => setSolarPreference(e.target.value)}
                  />
                </div>
              )}
            </div>

            {/* 3. Customer Contact Information */}
            <h2 style={{ fontSize: '1.2rem', fontWeight: 850, margin: '0 0 1rem' }}>
              3. Your Contact Details
            </h2>
            <div className="form-grid-2" style={{ marginBottom: '1.15rem' }}>
              <div className="field">
                <label htmlFor="q-name">Full Name or Organization *</label>
                <input
                  id="q-name"
                  type="text"
                  className="input"
                  placeholder="e.g. Mr. Tendai Moyo"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="q-phone">Phone Number *</label>
                <input
                  id="q-phone"
                  type="tel"
                  className="input"
                  placeholder="+263 77..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="q-wa">WhatsApp Number (if different)</label>
                <input
                  id="q-wa"
                  type="tel"
                  className="input"
                  placeholder="Same as phone if left blank"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="q-email">Email Address (Optional)</label>
                <input
                  id="q-email"
                  type="email"
                  className="input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="field" style={{ marginBottom: '1.35rem' }}>
              <label htmlFor="q-notes">Additional Site Notes or Questions</label>
              <textarea
                id="q-notes"
                rows={3}
                className="textarea"
                placeholder="Tell us about truck access, existing borehole depth, daily water needs, or appliances you want on solar..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div
              style={{
                background: 'var(--v-gold-100)',
                border: '1px solid #fde047',
                borderRadius: 14,
                padding: '1rem 1.2rem',
                marginBottom: '1.6rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
              }}
            >
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={requestFreeConsultation}
                  onChange={(e) => setRequestFreeConsultation(e.target.checked)}
                  style={{ width: 17, height: 17, accentColor: 'var(--v-blue-600)' }}
                />
                Include a Free Site Consultation &amp; Technical Assessment
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={paymentAck}
                  onChange={(e) => setPaymentAck(e.target.checked)}
                  style={{ width: 17, height: 17, accentColor: 'var(--v-blue-600)' }}
                />
                I note Vatican’s peace-of-mind policy: Fix and Supply — Payment is Done on Site
              </label>
            </div>

            <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
                {submitting ? 'Submitting Request...' : 'Submit Free Consultation Request'}
                <ArrowRightIcon size={18} />
              </button>

              <a
                href={fallbackDirectWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <WhatsAppIcon size={19} />
                Or Book via WhatsApp
              </a>

              <a
                href={`tel:${data.settings.phone_primary.replace(/\s+/g, '')}`}
                className="btn btn-outline"
              >
                <PhoneCallIcon size={17} />
                {data.settings.phone_primary}
              </a>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
