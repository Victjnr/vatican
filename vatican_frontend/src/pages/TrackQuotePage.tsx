import { useEffect, useState, type FormEvent } from 'react'
import { CheckCircleIcon, SearchIcon, WhatsAppIcon } from '../components/Icons'
import { api, buildWhatsAppLink } from '../lib/api'
import { useRouter } from '../lib/router'
import type { BootstrapPayload, QuoteStatus, TrackedQuoteStatus } from '../types/api'

const STATUS_LABELS: Record<QuoteStatus, string> = {
  new: 'Received — Pending Engineer Review',
  contacted: 'Team Contacted Client',
  site_visit_scheduled: 'Free Site Visit Scheduled',
  quoted: 'Formal Quotation Issued',
  approved: 'Approved — Rig / Solar Mobilization',
  completed: 'Completed & Commissioned On Site',
  cancelled: 'Cancelled',
}

const PIPELINE_STEPS: QuoteStatus[] = [
  'new',
  'contacted',
  'site_visit_scheduled',
  'quoted',
  'approved',
  'completed',
]

export function TrackQuotePage({ data }: { data: BootstrapPayload }) {
  const { query } = useRouter()
  const [refCode, setRefCode] = useState(() => query.get('ref') ?? '')
  const [phoneLast4, setPhoneLast4] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<TrackedQuoteStatus | null>(null)

  const lookup = async (codeToLookup: string, last4?: string) => {
    if (!codeToLookup.trim()) return
    setLoading(true)
    setError(null)
    try {
      const tracked = await api.trackQuote(codeToLookup.trim(), last4)
      setResult(tracked)
    } catch (err) {
      setResult(null)
      setError(
        err instanceof Error
          ? err.message
          : 'Could not find a quote request with that reference code.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const initialRef = query.get('ref')
    if (initialRef) {
      void lookup(initialRef)
    }
  }, [query])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    void lookup(refCode, phoneLast4)
  }

  const currentStepIdx = result ? PIPELINE_STEPS.indexOf(result.status) : -1

  return (
    <>
      <section className="section-dark" style={{ padding: '3.25rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 720 }}>
          <span className="eyebrow eyebrow-gold">Live Booking Status</span>
          <h1 className="section-title" style={{ color: '#ffffff' }}>
            Track Your Site Consultation &amp; Quote
          </h1>
          <p className="section-subtitle">
            Enter your <strong>VAT-YYYY-XXXX</strong> reference code to check your scheduled site
            visit date and formal quotation progress.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <form onSubmit={handleSubmit} className="form-card" style={{ marginBottom: '1.75rem' }}>
            <div className="form-grid-2" style={{ marginBottom: '1rem' }}>
              <div className="field">
                <label htmlFor="trk-ref">Reference Code *</label>
                <input
                  id="trk-ref"
                  type="text"
                  className="input"
                  placeholder="e.g. VAT-2026-1042"
                  value={refCode}
                  onChange={(e) => setRefCode(e.target.value.toUpperCase())}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="trk-last4">Last 4 Digits of Phone (Optional)</label>
                <input
                  id="trk-last4"
                  type="text"
                  maxLength={4}
                  className="input"
                  placeholder="e.g. 5119"
                  value={phoneLast4}
                  onChange={(e) => setPhoneLast4(e.target.value)}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <SearchIcon size={18} />
              {loading ? 'Checking Status...' : 'Track Reference'}
            </button>
          </form>

          {error && (
            <div
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#b91c1c',
                padding: '1rem 1.25rem',
                borderRadius: 14,
                fontWeight: 600,
              }}
            >
              {error}
            </div>
          )}

          {result && (
            <div className="form-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  paddingBottom: '1.15rem',
                  borderBottom: '1px solid var(--v-border)',
                  marginBottom: '1.35rem',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--v-text-soft)', fontWeight: 800 }}>
                    REFERENCE {result.reference_code}
                  </div>
                  <h2 style={{ margin: '0.2rem 0 0', fontSize: '1.35rem', fontWeight: 850 }}>
                    {result.customer_name} — {result.town_or_area}, {result.province}
                  </h2>
                </div>
                <span className={`status-badge status-${result.status}`}>
                  {STATUS_LABELS[result.status] ?? result.status}
                </span>
              </div>

              {/* Progress Stepper */}
              {result.status !== 'cancelled' && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                    gap: '0.6rem',
                    marginBottom: '1.6rem',
                  }}
                >
                  {PIPELINE_STEPS.map((step, index) => {
                    const done = index <= currentStepIdx
                    return (
                      <div
                        key={step}
                        style={{
                          padding: '0.65rem',
                          borderRadius: 10,
                          border: `1.5px solid ${done ? 'var(--v-blue-600)' : 'var(--v-border)'}`,
                          background: done ? 'var(--v-blue-50)' : '#ffffff',
                          fontSize: '0.76rem',
                          fontWeight: 750,
                          color: done ? 'var(--v-blue-800)' : 'var(--v-text-soft)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                        }}
                      >
                        {done && <CheckCircleIcon size={15} />}
                        <span style={{ textTransform: 'capitalize' }}>
                          {step.replace(/_/g, ' ')}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}

              <div className="form-grid-2" style={{ fontSize: '0.92rem', marginBottom: '1.5rem' }}>
                <div>
                  <strong>Requested Services:</strong>
                  <div style={{ color: 'var(--v-text-muted)', marginTop: '0.25rem' }}>
                    {(result.selected_services ?? []).join(', ') || result.service_category}
                  </div>
                </div>
                <div>
                  <strong>Site Visit Schedule:</strong>
                  <div style={{ color: 'var(--v-text-muted)', marginTop: '0.25rem' }}>
                    {result.scheduled_visit_at
                      ? `Confirmed: ${new Date(result.scheduled_visit_at).toLocaleString()}`
                      : result.preferred_visit_date
                        ? `Preferred Date: ${result.preferred_visit_date}`
                        : 'Being scheduled by operations team'}
                  </div>
                </div>
                {result.estimated_total_usd && (
                  <div>
                    <strong>Initial Estimator Guide:</strong>
                    <div style={{ color: 'var(--v-text-muted)' }}>
                      ${Number(result.estimated_total_usd).toLocaleString()} USD
                    </div>
                  </div>
                )}
                {result.quoted_amount_usd && (
                  <div>
                    <strong>Formal Vatican Quotation:</strong>
                    <div style={{ color: 'var(--v-green-600)', fontWeight: 850, fontSize: '1.1rem' }}>
                      ${Number(result.quoted_amount_usd).toLocaleString()} USD
                    </div>
                  </div>
                )}
              </div>

              <a
                href={buildWhatsAppLink(
                  data.settings.whatsapp_number,
                  `Hello ${data.settings.company_name}, I am following up on my quote reference *${result.reference_code}* (${result.town_or_area}).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%' }}
              >
                <WhatsAppIcon size={18} />
                <span>Message Team on WhatsApp ({result.reference_code})</span>
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
