import { useState } from 'react'
import { CostEstimatorWidget } from '../components/CostEstimatorWidget'
import {
  ArrowRightIcon,
  CalculatorIcon,
  CheckCircleIcon,
  DrillRigIcon,
  MapPinIcon,
  PhoneCallIcon,
  ServiceDynamicIcon,
  ShieldCheckIcon,
  StarIcon,
  SunSolarIcon,
  WhatsAppIcon,
} from '../components/Icons'
import { buildWhatsAppLink, resolveAssetUrl } from '../lib/api'
import { Link } from '../lib/router'
import type { BootstrapPayload, ProjectCategory, ServiceCategory } from '../types/api'

interface HomePageProps {
  data: BootstrapPayload
}

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Professional & Experienced Team',
    desc: 'Seasoned hydrogeologists, heavy-rig drillers, and certified solar technicians delivering reliable workmanship across Zimbabwe.',
  },
  {
    title: 'High Quality Equipment',
    desc: 'Modern high-pressure rotary drilling rigs, genuine Class 9/10 blue uPVC casing, stainless-steel pumps, and Tier-1 solar hardware.',
  },
  {
    title: 'Affordable Prices & Pay On Site',
    desc: 'Transparent metre-by-metre & turnkey pricing with our signature Fix and Supply policy — payment is done right on site.',
  },
  {
    title: 'Quick Turnaround',
    desc: 'Rapid rig mobilization and same-week solar & tank commissioning so your home, farm, or business gets water and power fast.',
  },
  {
    title: 'Free Site Consultation',
    desc: 'Complimentary site inspection, access check, and solar load sizing before you commit to your project.',
  },
]

const PROJECT_CATEGORY_LABELS: Record<'all' | ProjectCategory, string> = {
  all: 'All Projects',
  borehole: 'Borehole Drilling',
  solar_pumping: 'Solar Pumping',
  home_solar: 'Home & Office Solar',
  tank_installation: 'Tank & Water Systems',
}

export function HomePage({ data }: HomePageProps) {
  const { settings, services, estimator_packages, projects, testimonials } = data
  const [serviceTab, setServiceTab] = useState<'all' | ServiceCategory>('all')
  const [projectTab, setProjectTab] = useState<'all' | ProjectCategory>('all')

  const displayedServices =
    serviceTab === 'all' ? services : services.filter((s) => s.category === serviceTab)

  const displayedProjects = (
    projectTab === 'all' ? projects : projects.filter((p) => p.category === projectTab)
  ).slice(0, 6)

  const waHeroUrl = buildWhatsAppLink(
    settings.whatsapp_number,
    `Hello ${settings.company_name}! I would like to book a Free Site Consultation for Borehole Drilling / Solar System Installation.`,
  )

  return (
    <>
      {/* 1. HERO SECTION */}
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
              <span className="highlight-gold">Reliable Solar Power</span> Solutions Across Zimbabwe
            </h1>

            <p className="hero-lead">
              From precision geophysical groundwater surveys and deep rock borehole drilling to
              solar water pumping, elevated tank stands, and 24/7 home &amp; office hybrid solar
              systems. <strong>{settings.quality_promise}</strong>
            </p>

            <div className="hero-cta-row">
              <Link to="/quote" className="btn btn-gold btn-lg">
                Book Free Site Consultation
                <ArrowRightIcon size={19} />
              </Link>
              <Link to="/estimator" className="btn btn-outline-light btn-lg">
                <CalculatorIcon size={19} />
                Estimate Cost Online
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

            <div className="hero-trust-strip">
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
            </div>
          </div>

          <div className="hero-visual-card">
            <img
              src="/images/hero-rig-solar.jpg"
              alt="Vatican Borehole Drilling Rig and Solar Water Pumping Installation in Zimbabwe"
            />
            <div className="hero-floating-badge">
              <div>
                <div style={{ fontSize: '0.74rem', color: '#38bdf8', fontWeight: 800, textTransform: 'uppercase' }}>
                  Our Quality Guarantee
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#ffffff' }}>
                  {settings.quality_promise}
                </div>
              </div>
              <a
                href={`tel:${settings.phone_primary.replace(/\s+/g, '')}`}
                className="btn btn-primary btn-sm"
              >
                <PhoneCallIcon size={15} />
                Call {settings.phone_primary}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR CORE SERVICES (BOREHOLE DRILLING + SOLAR SYSTEM INSTALLATION) */}
      <section className="section" id="services">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Complete Water &amp; Energy Engineering</span>
            <h2 className="section-title">Borehole Drilling &amp; Solar Installation Services</h2>
            <p className="section-subtitle">
              One trusted engineering team handling your entire water and clean energy infrastructure
              anywhere in Zimbabwe—with on-site payment upon supply and installation.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
            <div className="pillar-tabs">
              <button
                type="button"
                className={`pillar-tab ${serviceTab === 'all' ? 'active' : ''}`}
                onClick={() => setServiceTab('all')}
              >
                All Services ({services.length})
              </button>
              <button
                type="button"
                className={`pillar-tab ${serviceTab === 'borehole' ? 'active' : ''}`}
                onClick={() => setServiceTab('borehole')}
              >
                <DrillRigIcon size={18} />
                Borehole Drilling ({services.filter((s) => s.category === 'borehole').length})
              </button>
              <button
                type="button"
                className={`pillar-tab ${serviceTab === 'solar' ? 'active' : ''}`}
                onClick={() => setServiceTab('solar')}
              >
                <SunSolarIcon size={18} />
                Solar System Installation ({services.filter((s) => s.category === 'solar').length})
              </button>
            </div>
          </div>

          <div className="services-grid">
            {displayedServices.map((service) => {
              const isSolar = service.category === 'solar'
              return (
                <article
                  key={service.id}
                  className={`service-card ${isSolar ? 'solar-accent' : ''}`}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div className="service-icon-box">
                        <ServiceDynamicIcon iconKey={service.icon_key} size={26} />
                      </div>
                      <span className="service-cat-tag">
                        {isSolar ? 'Solar Energy' : 'Borehole & Water'}
                      </span>
                    </div>

                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.short_description}</p>

                    <ul className="feature-list">
                      {(service.features ?? []).slice(0, 4).map((feat) => (
                        <li key={feat}>
                          <CheckCircleIcon size={16} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-footer">
                    <div className="price-hint">
                      {service.starting_price_usd ? (
                        <>
                          <span className="price-hint-val">
                            From ${Number(service.starting_price_usd).toLocaleString()}
                          </span>
                          <span className="price-hint-unit">{service.price_unit}</span>
                        </>
                      ) : (
                        <>
                          <span className="price-hint-val">Custom Quote</span>
                          <span className="price-hint-unit">Free site assessment</span>
                        </>
                      )}
                    </div>

                    <Link
                      to={`/quote?category=${service.category}&service=${encodeURIComponent(service.title)}`}
                      className="btn btn-outline btn-sm"
                    >
                      Request Quote
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE VATICAN (DARK INDUSTRIAL SECTION FROM BANNER) */}
      <section className="section section-dark">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '2.5rem',
              alignItems: 'center',
              marginBottom: '2.75rem',
            }}
          >
            <div>
              <span className="eyebrow eyebrow-gold">Why Choose Us !</span>
              <h2 className="section-title">
                Guaranteed Depth, Clean Water &amp; 24/7 Solar Reliability
              </h2>
              <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
                {settings.solar_motto}. Whether you are developing a new residential stand, upgrading
                farm irrigation in Mashonaland, or securing uninterrupted backup power for your
                office, Vatican delivers end-to-end accountability.
              </p>
              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                <Link to="/quote" className="btn btn-gold">
                  Schedule Free Site Visit
                </Link>
                <a
                  href={`tel:${settings.phone_primary.replace(/\s+/g, '')}`}
                  className="btn btn-outline-light"
                >
                  <PhoneCallIcon size={17} />
                  {settings.phone_primary}
                </a>
              </div>
            </div>

            <div className="why-grid">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.title} className="why-card">
                  <div
                    style={{
                      color: 'var(--v-gold-400)',
                      fontWeight: 850,
                      fontSize: '1.02rem',
                      marginBottom: '0.45rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                    }}
                  >
                    <ShieldCheckIcon size={20} />
                    {item.title}
                  </div>
                  <p style={{ fontSize: '0.88rem', color: '#cbd5e1', margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE BOREHOLE & SOLAR COST ESTIMATOR */}
      <section className="section section-alt" id="estimator">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow-green">Instant Transparent Pricing</span>
            <h2 className="section-title">Interactive Borehole &amp; Solar Cost Estimator</h2>
            <p className="section-subtitle">
              Configure your target borehole depth, pump type, elevated water tank, or hybrid solar
              kVA capacity and lock in a free on-site engineering assessment.
            </p>
          </div>

          <CostEstimatorWidget packages={estimator_packages} settings={settings} />
        </div>
      </section>

      {/* 5. COMPLETED PROJECTS PORTFOLIO */}
      <section className="section" id="projects">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Proven Field Track Record</span>
            <h2 className="section-title">Recent Borehole &amp; Solar Projects in Zimbabwe</h2>
            <p className="section-subtitle">
              Explore real residential, agricultural, school, and commercial installations completed
              by our drilling rigs and solar teams.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
            <div className="pillar-tabs">
              {(Object.keys(PROJECT_CATEGORY_LABELS) as Array<'all' | ProjectCategory>).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`pillar-tab ${projectTab === cat ? 'active' : ''}`}
                    onClick={() => setProjectTab(cat)}
                  >
                    {PROJECT_CATEGORY_LABELS[cat]}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="projects-grid">
            {displayedProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-img-wrap">
                  <img
                    src={resolveAssetUrl(project.image_url)}
                    alt={project.title}
                    loading="lazy"
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      background: 'rgba(6, 15, 29, 0.84)',
                      color: '#38bdf8',
                      fontSize: '0.73rem',
                      fontWeight: 800,
                      padding: '0.28rem 0.7rem',
                      borderRadius: 999,
                      textTransform: 'uppercase',
                    }}
                  >
                    {PROJECT_CATEGORY_LABELS[project.category] ?? project.category}
                  </span>
                </div>

                <div style={{ padding: '1.4rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--v-text-soft)',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <MapPinIcon size={14} />
                    {project.location} • {project.province}
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 850, margin: '0.4rem 0 0.5rem' }}>
                    {project.title}
                  </h3>

                  <div className="project-specs-bar">
                    {project.depth_meters && (
                      <span className="spec-chip">Depth: {project.depth_meters}m</span>
                    )}
                    {project.yield_lph && (
                      <span className="spec-chip">
                        Yield: {project.yield_lph.toLocaleString()} L/hr
                      </span>
                    )}
                    {project.solar_capacity && (
                      <span className="spec-chip">{project.solar_capacity}</span>
                    )}
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--v-text-muted)', margin: 0 }}>
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
            <Link to="/projects" className="btn btn-outline">
              View All Completed Projects
              <ArrowRightIcon size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER TESTIMONIALS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Trusted by Homeowners, Farmers &amp; Schools</span>
            <h2 className="section-title">What Our Zimbabwean Clients Say</h2>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <blockquote key={t.id} className="testimonial-card" style={{ margin: 0 }}>
                <div>
                  <div style={{ display: 'flex', gap: '0.2rem', color: 'var(--v-gold-500)', marginBottom: '0.85rem' }}>
                    {Array.from({ length: t.rating || 5 }).map((_, idx) => (
                      <StarIcon key={idx} size={17} />
                    ))}
                  </div>
                  <p style={{ fontSize: '0.95rem', color: 'var(--v-navy-800)', fontStyle: 'italic', marginBottom: '1.25rem' }}>
                    “{t.quote}”
                  </p>
                </div>
                <footer style={{ borderTop: '1px solid var(--v-border)', paddingTop: '0.85rem' }}>
                  <div style={{ fontWeight: 800, color: 'var(--v-navy-900)', fontSize: '0.95rem' }}>
                    {t.client_name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--v-text-soft)' }}>
                    {t.client_role ? `${t.client_role} • ` : ''}
                    {t.location}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CALL TO ACTION */}
      <section className="section section-dark" style={{ padding: '4rem 0' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <span className="onsite-pill" style={{ marginBottom: '0.85rem' }}>
              {settings.payment_policy}
            </span>
            <h2 className="section-title" style={{ marginBottom: '0.6rem' }}>
              Ready for Clean Borehole Water or 24/7 Solar Power?
            </h2>
            <p className="section-subtitle">
              Visit us at <strong>{settings.address}</strong> or book a Free Site Consultation
              anywhere in Zimbabwe today.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link to="/quote" className="btn btn-gold btn-lg">
              Request Free Consultation
              <ArrowRightIcon size={18} />
            </Link>
            <a
              href={waHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <WhatsAppIcon size={19} />
              WhatsApp {settings.phone_primary}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
