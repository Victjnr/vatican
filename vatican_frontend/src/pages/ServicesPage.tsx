import { useEffect, useState } from 'react'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  DrillRigIcon,
  PhoneCallIcon,
  ServiceDynamicIcon,
  ShieldCheckIcon,
  SunSolarIcon,
} from '../components/Icons'
import { Link, useRouter } from '../lib/router'
import type { BootstrapPayload, ServiceCategory } from '../types/api'

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Professional & Experienced Team',
    desc: 'Seasoned hydrogeologists, heavy-rig drillers, and certified solar technicians across Zimbabwe.',
  },
  {
    title: 'High Quality Equipment',
    desc: 'High-pressure rotary drilling rigs, genuine Class 9/10 blue uPVC casing, stainless-steel pumps, and Tier-1 solar hardware.',
  },
  {
    title: 'Affordable Prices & Pay On Site',
    desc: 'Transparent pricing backed by our Fix and Supply policy — payment is done right on site.',
  },
  {
    title: 'Quick Turnaround',
    desc: 'Rapid rig mobilization and same-week solar & tank commissioning anywhere in Zimbabwe.',
  },
  {
    title: 'Free Site Consultation',
    desc: 'Complimentary site inspection, access check, and solar load sizing before you commit.',
  },
]

export function ServicesPage({ data }: { data: BootstrapPayload }) {
  const { query } = useRouter()
  const queryTab = query.get('tab')
  const [tab, setTab] = useState<'all' | ServiceCategory>(
    queryTab === 'borehole' || queryTab === 'solar' ? queryTab : 'all',
  )

  useEffect(() => {
    if (queryTab === 'borehole' || queryTab === 'solar') {
      setTab(queryTab)
    }
  }, [queryTab])

  const list =
    tab === 'all' ? data.services : data.services.filter((s) => s.category === tab)

  return (
    <>
      <section className="section-dark" style={{ padding: '3.5rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 780 }}>
          <span className="onsite-pill" style={{ marginBottom: '1rem' }}>
            <ShieldCheckIcon size={14} />
            {data.settings.payment_policy}
          </span>
          <h1 className="section-title" style={{ color: '#ffffff' }}>
            Our Borehole Drilling &amp; Solar Installation Services
          </h1>
          <p className="section-subtitle">
            {data.settings.coverage_badge}. Every project begins with an honest technical
            assessment and uses genuine heavy-duty casing, stainless-steel submersible pumps, and
            Tier-1 solar components.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
            <div className="pillar-tabs">
              <button
                type="button"
                className={`pillar-tab ${tab === 'all' ? 'active' : ''}`}
                onClick={() => setTab('all')}
              >
                All Services ({data.services.length})
              </button>
              <button
                type="button"
                className={`pillar-tab ${tab === 'borehole' ? 'active' : ''}`}
                onClick={() => setTab('borehole')}
              >
                <DrillRigIcon size={18} />
                Borehole Drilling ({data.services.filter((s) => s.category === 'borehole').length})
              </button>
              <button
                type="button"
                className={`pillar-tab ${tab === 'solar' ? 'active' : ''}`}
                onClick={() => setTab('solar')}
              >
                <SunSolarIcon size={18} />
                Solar System Installation ({data.services.filter((s) => s.category === 'solar').length})
              </button>
            </div>
          </div>

          <div className="services-grid">
            {list.map((service) => {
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
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div className="service-icon-box">
                        <ServiceDynamicIcon iconKey={service.icon_key} size={26} />
                      </div>
                      <span className="service-cat-tag">
                        {isSolar ? 'Solar System Installation' : 'Borehole Drilling Service'}
                      </span>
                    </div>
                    <h2 className="service-title">{service.title}</h2>
                    <p className="service-desc">{service.full_description}</p>
                    <ul className="feature-list">
                      {(service.features ?? []).map((feat) => (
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
                          <span className="price-hint-val">Site Quote</span>
                          <span className="price-hint-unit">{service.price_unit || 'Free assessment'}</span>
                        </>
                      )}
                    </div>
                    <Link
                      to={`/quote?category=${service.category}&service=${encodeURIComponent(service.title)}`}
                      className="btn btn-primary btn-sm"
                    >
                      Book Service
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Execution Process */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">How We Work</span>
            <h2 className="section-title">
              From Free Site Consultation to Flowing Water &amp; 24/7 Power
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {[
              {
                step: '01',
                title: 'Free Site Consultation & Siting',
                desc: 'We inspect truck access, conduct electronic geophysical aquifer siting or solar load auditing, and provide a clear written quote.',
              },
              {
                step: '02',
                title: 'Mobilization & Drilling / Mounting',
                desc: 'Our rig drills to guaranteed depth with Class 9/10 blue uPVC casing & gravel pack, or our solar team mounts Tier-1 panels.',
              },
              {
                step: '03',
                title: 'Flushing, Pump & Inverter Commissioning',
                desc: 'We flush the borehole clean, fit submersible pumps, erect elevated tank stands, or wire hybrid lithium protection boards.',
              },
              {
                step: '04',
                title: 'On-Site Verification & Payment',
                desc: 'Fix and Supply — Payment is done on site once materials are delivered and clean water or solar power is commissioned.',
              },
            ].map((item) => (
              <div
                key={item.step}
                style={{
                  background: 'var(--v-bg)',
                  border: '1px solid var(--v-border)',
                  borderRadius: 'var(--v-radius-md)',
                  padding: '1.5rem',
                }}
              >
                <div
                  style={{
                    fontSize: '1.8rem',
                    fontWeight: 900,
                    color: 'var(--v-blue-600)',
                    marginBottom: '0.4rem',
                  }}
                >
                  {item.step}
                </div>
                <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.06rem', fontWeight: 800 }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--v-text-muted)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Why Choose Us Details */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow-gold">Why Choose Us !</span>
            <h2 className="section-title">The Vatican Engineering Advantage</h2>
          </div>

          <div className="why-grid" style={{ marginBottom: '2rem' }}>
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

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link to="/estimator" className="btn btn-gold">
              Estimate Package Cost
              <ArrowRightIcon size={17} />
            </Link>
            <a
              href={`tel:${data.settings.phone_primary.replace(/\s+/g, '')}`}
              className="btn btn-outline-light"
            >
              <PhoneCallIcon size={17} />
              Call {data.settings.phone_primary}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
