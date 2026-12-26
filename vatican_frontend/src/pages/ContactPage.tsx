import { useState, type FormEvent } from 'react'
import {
  CheckCircleIcon,
  FacebookIcon,
  MailIcon,
  MapPinIcon,
  PhoneCallIcon,
  TikTokIcon,
  WhatsAppIcon,
} from '../components/Icons'
import { api, buildWhatsAppLink } from '../lib/api'
import type { BootstrapPayload } from '../types/api'

export function ContactPage({ data }: { data: BootstrapPayload }) {
  const { settings } = data
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [sentMessage, setSentMessage] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSending(true)
    setErrorMsg(null)
    try {
      const res = await api.submitInquiry({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        subject: subject.trim(),
        message: message.trim(),
      })
      setSentMessage(res.message)
      setName('')
      setPhone('')
      setEmail('')
      setSubject('')
      setMessage('')
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not send message right now. Please call or WhatsApp us directly.',
      )
    } finally {
      setSending(false)
    }
  }

  const waUrl = buildWhatsAppLink(
    settings.whatsapp_number,
    `Hello ${settings.company_name}! I have an inquiry regarding your borehole and solar services.`,
  )

  return (
    <>
      <section className="section-dark" style={{ padding: '3.5rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 740 }}>
          <span className="eyebrow eyebrow-gold">{settings.coverage_badge}</span>
          <h1 className="section-title" style={{ color: '#ffffff' }}>
            Contact Vatican Boreholes &amp; Solar System
          </h1>
          <p className="section-subtitle">
            Headquartered at <strong>{settings.address}</strong> with rapid mobile drilling rigs and
            solar installation teams serving every province in Zimbabwe.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem',
              alignItems: 'start',
            }}
          >
            {/* Left Contact Cards + Official Banner */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div className="form-card" style={{ padding: '1.6rem' }}>
                <h2 style={{ margin: '0 0 1rem', fontSize: '1.2rem', fontWeight: 850 }}>
                  Direct Dispatch &amp; Office Contacts
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                    <div className="service-icon-box" style={{ width: 42, height: 42, margin: 0 }}>
                      <PhoneCallIcon size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--v-text-soft)' }}>
                        CALL OR WHATSAPP HOTLINES
                      </div>
                      <div style={{ fontWeight: 850, fontSize: '1.05rem' }}>
                        <a href={`tel:${settings.phone_primary.replace(/\s+/g, '')}`}>
                          {settings.phone_primary}
                        </a>
                      </div>
                      {settings.phone_secondary &&
                        settings.phone_secondary !== settings.phone_primary && (
                          <div style={{ fontWeight: 800, fontSize: '0.98rem', color: 'var(--v-navy-700)' }}>
                            <a href={`tel:${settings.phone_secondary.replace(/\s+/g, '')}`}>
                              {settings.phone_secondary}
                            </a>
                          </div>
                        )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                    <div className="service-icon-box" style={{ width: 42, height: 42, margin: 0 }}>
                      <MapPinIcon size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--v-text-soft)' }}>
                        HEAD OFFICE LOCATION
                      </div>
                      <div style={{ fontWeight: 800 }}>{settings.address}</div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--v-green-600)', fontWeight: 700 }}>
                        {settings.coverage_badge}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                    <div className="service-icon-box" style={{ width: 42, height: 42, margin: 0 }}>
                      <MailIcon size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--v-text-soft)' }}>
                        EMAIL QUOTATIONS &amp; TENDERS
                      </div>
                      <a
                        href={`mailto:${settings.email}`}
                        style={{ fontWeight: 800, color: 'var(--v-blue-700)' }}
                      >
                        {settings.email}
                      </a>
                      <div style={{ fontSize: '0.82rem', color: 'var(--v-text-soft)' }}>
                        {settings.working_hours}
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '1.35rem', display: 'grid', gap: '0.75rem' }}>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                    style={{ width: '100%' }}
                  >
                    <WhatsAppIcon size={19} />
                    Start Instant WhatsApp Chat
                  </a>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '0.85rem',
                      borderTop: '1px solid var(--v-border)',
                    }}
                  >
                    <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--v-text-soft)' }}>
                      FOLLOW OUR WORK
                    </span>
                    <div className="social-links-row">
                      <a
                        href={settings.facebook_url || 'https://www.facebook.com'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon-btn social-icon-btn-light facebook"
                        aria-label="Follow us on Facebook"
                        title="Facebook"
                      >
                        <FacebookIcon size={18} />
                      </a>
                      <a
                        href={settings.tiktok_url || 'https://www.tiktok.com'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon-btn social-icon-btn-light tiktok"
                        aria-label="Follow us on TikTok"
                        title="TikTok"
                      >
                        <TikTokIcon size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <form onSubmit={handleSubmit} className="form-card">
              <h2 style={{ margin: '0 0 0.4rem', fontSize: '1.3rem', fontWeight: 850 }}>
                Send Us a Direct Inquiry or Callback Request
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--v-text-muted)', marginBottom: '1.35rem' }}>
                Have a question about borehole flushing, water testing, tank stands, or solar
                maintenance? Leave a message and our team will call you back.
              </p>

              {sentMessage && (
                <div
                  style={{
                    background: 'var(--v-green-100)',
                    color: '#15803d',
                    padding: '0.95rem 1.1rem',
                    borderRadius: 12,
                    marginBottom: '1.2rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <CheckCircleIcon size={19} />
                  <span>{sentMessage}</span>
                </div>
              )}

              {errorMsg && (
                <div
                  style={{
                    background: '#fef2f2',
                    color: '#b91c1c',
                    padding: '0.95rem 1.1rem',
                    borderRadius: 12,
                    marginBottom: '1.2rem',
                    fontWeight: 600,
                  }}
                >
                  {errorMsg}
                </div>
              )}

              <div className="form-grid-2" style={{ marginBottom: '1rem' }}>
                <div className="field">
                  <label htmlFor="c-name">Your Name *</label>
                  <input
                    id="c-name"
                    type="text"
                    className="input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="c-phone">Phone / WhatsApp Number *</label>
                  <input
                    id="c-phone"
                    type="tel"
                    className="input"
                    placeholder="+263..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2" style={{ marginBottom: '1rem' }}>
                <div className="field">
                  <label htmlFor="c-email">Email (Optional)</label>
                  <input
                    id="c-email"
                    type="email"
                    className="input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="c-subj">Subject *</label>
                  <input
                    id="c-subj"
                    type="text"
                    className="input"
                    placeholder="e.g. Borehole Flushing / 5kVA Solar"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="field" style={{ marginBottom: '1.35rem' }}>
                <label htmlFor="c-msg">Message *</label>
                <textarea
                  id="c-msg"
                  rows={4}
                  className="textarea"
                  placeholder="How can our borehole drilling or solar engineering team assist you?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg" disabled={sending}>
                {sending ? 'Sending Message...' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
