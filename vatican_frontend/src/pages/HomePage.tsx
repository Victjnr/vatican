import {
  ArrowRightIcon,
  CalculatorIcon,
  CheckCircleIcon,
  DrillRigIcon,
  MapPinIcon,
  PhoneCallIcon,
  ShieldCheckIcon,
  SunSolarIcon,
  WhatsAppIcon,
} from '../components/Icons'
import { buildWhatsAppLink } from '../lib/api'
import { Link } from '../lib/router'
import type { BootstrapPayload } from '../types/api'

interface HomePageProps {
  data: BootstrapPayload
}

const WHY_CHOOSE_PILLS = [
  'Professional & Experienced Team',
  'High Quality Equipment',
  'Affordable Prices',
  'Quick Turnaround',
  'Free Site Consultation',
]

export function HomePage({ data }: HomePageProps) {
  const { settings, services } = data

  const boreholeServices = services.filter((s) => s.category === 'borehole')
  const solarServices = services.filter((s) => s.category === 'solar')

  const waHeroUrl = buildWhatsAppLink(
    settings.whatsapp_number,
    `Hello ${settings.company_name}! I would like to book a Free Site Consultation for Borehole Drilling / Solar System Installation.`,
  )

  return (
    <>
      {/* 1. CONCISE EXECUTIVE HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-badges">
              <span className="onsite-pill">
                <ShieldCheckIcon size={14} />
                {settings.payment_policy}
              </span>
              <span className="zimbabwe-supply-chip">
                <MapPinIcon size={14} />
                {settings.coverage_badge}
              </span>
            </div>

            <h1 className="hero-title">
              <span className="highlight-cyan">Clean Water</span> &amp;{' '}
              <span className="highlight-gold">Reliable Solar Power</span> Across Zimbabwe
            </h1>

            <p className="hero-lead">
              End-to-end borehole siting, deep rock drilling, solar water pumping, elevated tanks,
              and 24/7 hybrid solar power systems. <strong>{settings.quality_promise}</strong>
            </p>

            <div className="hero-cta-row">
              <Link to="/quote" className="btn btn-gold btn-lg">
                Book Free Site Consultation
                <ArrowRightIcon size={19} />
              </Link>
              <Link to="/estimator" className="btn btn-outline-light btn-lg">
                <CalculatorIcon size={19} />
                Cost Estimator
              </Link>
              <a
                href={waHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <WhatsAppIcon size={19} />
                WhatsApp Us
              </a>
            </div>

            {/* <div className="hero-trust-strip">
              <div>
                <div className="trust-stat-val">{settings.boreholes_drilled}</div>
                <div className="trust-stat-lbl">Boreholes Drilled</div>
              </div>
              <div>
                <div className="trust-stat-val">{settings.solar_installations}</div>
                <div className="trust-stat-lbl">Solar Systems Installed</div>
              </div>
              <div>
                <div className="trust-stat-val">{settings.provinces_covered}</div>
                <div className="trust-stat-lbl">Provinces Served</div>
              </div>
              <div>
                <div className="trust-stat-val">{settings.years_experience}</div>
                <div className="trust-stat-lbl">Years Experience</div>
              </div>
            </div> */}
          </div>

          <div className="hero-visual-card">
            <img
              src="/images/hero-rig-solar.jpg"
              alt="Vatican Borehole Drilling Rig and Solar Water Pumping Installation in Zimbabwe"
            />
            <div className="hero-floating-badge">
              <div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    color: '#38bdf8',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                  }}
                >
                  Direct Hotline
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#ffffff' }}>
                  {settings.address}
                </div>
              </div>
              <a
                href={`tel:${settings.phone_primary.replace(/\s+/g, '')}`}
                className="btn btn-primary btn-sm"
              >
                <PhoneCallIcon size={15} />
                {settings.phone_primary}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TWO CORE DIVISIONS AT A GLANCE (GATEWAY TO /services) */}
      <section className="section" style={{ padding: '3.75rem 0' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '2.25rem' }}>
            <span className="eyebrow">What We Do</span>
            <h2 className="section-title">Two Core Divisions, One Trusted Team</h2>
            <p className="section-subtitle">
              Select a division below to explore full technical specifications, pricing guides, and
              turnkey options.
            </p>
          </div>

          <div className="home-pillars-grid">
            {/* Pillar 1: Borehole Drilling */}
            <div className="home-pillar-card">
              <div className="home-pillar-header">
                <div className="service-icon-box" style={{ margin: 0 }}>
                  <DrillRigIcon size={26} />
                </div>
                <div>
                  <span className="service-cat-tag">Water Infrastructure</span>
                  <h3 style={{ margin: '0.15rem 0 0', fontSize: '1.35rem', fontWeight: 850 }}>
                    Borehole Drilling Services
                  </h3>
                </div>
              </div>

              <p style={{ fontSize: '0.93rem', color: 'var(--v-text-muted)', margin: '0 0 1.1rem' }}>
                Complete groundwater development from scientific siting and rotary drilling to
                Class 9/10 casing, submersible pumps, water lab analysis, and tank stands.
              </p>

              <ul className="home-checklist">
                {boreholeServices.map((svc) => (
                  <li key={svc.id}>
                    <CheckCircleIcon size={16} />
                    <span>{svc.title}</span>
                  </li>
                ))}
              </ul>

              <div className="home-pillar-actions">
                <Link to="/services?tab=borehole" className="btn btn-primary btn-sm">
                  View Borehole Details
                  <ArrowRightIcon size={15} />
                </Link>
                <Link to="/quote?category=borehole" className="btn btn-outline btn-sm">
                  Request Drilling Quote
                </Link>
              </div>
            </div>

            {/* Pillar 2: Solar System Installation */}
            <div className="home-pillar-card solar">
              <div className="home-pillar-header">
                <div
                  className="service-icon-box"
                  style={{ margin: 0, background: '#fef3c7', color: '#d97706' }}
                >
                  <SunSolarIcon size={26} />
                </div>
                <div>
                  <span className="service-cat-tag" style={{ color: '#d97706' }}>
                    24/7 Clean Energy
                  </span>
                  <h3 style={{ margin: '0.15rem 0 0', fontSize: '1.35rem', fontWeight: 850 }}>
                    Solar System Installation
                  </h3>
                </div>
              </div>

              <p style={{ fontSize: '0.93rem', color: 'var(--v-text-muted)', margin: '0 0 1.1rem' }}>
                {settings.solar_motto}. Zero-fuel solar water pumping kits, hybrid home &amp; office
                lithium systems, backup power, and LED solar street lighting.
              </p>

              <ul className="home-checklist">
                {solarServices.map((svc) => (
                  <li key={svc.id}>
                    <CheckCircleIcon size={16} />
                    <span>{svc.title}</span>
                  </li>
                ))}
              </ul>

              <div className="home-pillar-actions">
                <Link to="/services?tab=solar" className="btn btn-gold btn-sm">
                  View Solar Solutions
                  <ArrowRightIcon size={15} />
                </Link>
                <Link to="/quote?category=solar" className="btn btn-outline btn-sm">
                  Request Solar Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPACT WHY CHOOSE US + QUICK NAVIGATION GATEWAY */}
      <section className="section section-dark" style={{ padding: '3.5rem 0' }}>
        <div className="container">
          <div className="home-gateway-box">
            <div>
              <span className="eyebrow eyebrow-gold" style={{ marginBottom: '0.7rem' }}>
                Why Choose Vatican
              </span>
              <h2
                className="section-title"
                style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.15rem)', marginBottom: '0.85rem' }}
              >
                Plan, Price, or Inspect Our Work in One Click
              </h2>
              <div className="why-pills-wrap">
                {WHY_CHOOSE_PILLS.map((pill) => (
                  <span key={pill} className="why-inline-pill">
                    <ShieldCheckIcon size={15} />
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div className="home-quick-links">
              <Link to="/catalogues" className="quick-gateway-tile">
                <div>
                  <div className="quick-tile-kicker">Downloadable Brochures</div>
                  <div className="quick-tile-title">Official Flyers &amp; Catalogues</div>
                  <div className="quick-tile-sub">
                    View &amp; download our official solar &amp; borehole price flyers
                  </div>
                </div>
                <ArrowRightIcon size={20} />
              </Link>

              <Link to="/estimator" className="quick-gateway-tile">
                <div>
                  <div className="quick-tile-kicker">Instant Budget Guide</div>
                  <div className="quick-tile-title">Interactive Cost Estimator</div>
                  <div className="quick-tile-sub">
                    Calculate borehole depth &amp; solar kVA packages
                  </div>
                </div>
                <ArrowRightIcon size={20} />
              </Link>

              <Link to="/projects" className="quick-gateway-tile">
                <div>
                  <div className="quick-tile-kicker">Field Portfolio &amp; Reviews</div>
                  <div className="quick-tile-title">Our Completed Projects</div>
                  <div className="quick-tile-sub">
                    See real installations &amp; client testimonials across Zimbabwe
                  </div>
                </div>
                <ArrowRightIcon size={20} />
              </Link>

              <Link to="/track" className="quick-gateway-tile">
                <div>
                  <div className="quick-tile-kicker">Existing Booking?</div>
                  <div className="quick-tile-title">Track Your Quote Status</div>
                  <div className="quick-tile-sub">
                    Check your site visit &amp; quotation by VAT reference code
                  </div>
                </div>
                <ArrowRightIcon size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
