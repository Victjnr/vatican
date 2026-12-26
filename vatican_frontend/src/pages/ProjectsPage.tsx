import { useState } from 'react'
import { ArrowRightIcon, MapPinIcon, StarIcon } from '../components/Icons'
import { resolveAssetUrl } from '../lib/api'
import { Link } from '../lib/router'
import type { BootstrapPayload, ProjectCategory } from '../types/api'

const LABELS: Record<'all' | ProjectCategory, string> = {
  all: 'All Projects',
  borehole: 'Borehole Drilling',
  solar_pumping: 'Solar Pumping',
  home_solar: 'Home & Office Solar',
  tank_installation: 'Tank Installations',
}

export function ProjectsPage({ data }: { data: BootstrapPayload }) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all')

  const projects =
    filter === 'all' ? data.projects : data.projects.filter((p) => p.category === filter)

  return (
    <>
      <section className="section-dark" style={{ padding: '3.5rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 760 }}>
          <span className="eyebrow eyebrow-gold">{data.settings.coverage_badge}</span>
          <h1 className="section-title" style={{ color: '#ffffff' }}>
            Completed Projects &amp; Client Reviews
          </h1>
          <p className="section-subtitle">
            Real field results and verified customer feedback across residential homesteads, A1/A2
            farms, schools, clinics, and commercial premises throughout Zimbabwe.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
            <div className="pillar-tabs">
              {(Object.keys(LABELS) as Array<'all' | ProjectCategory>).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`pillar-tab ${filter === key ? 'active' : ''}`}
                  onClick={() => setFilter(key)}
                >
                  {LABELS[key]}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-img-wrap">
                  <img src={resolveAssetUrl(project.image_url)} alt={project.title} />
                </div>
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--v-blue-700)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <MapPinIcon size={14} />
                    {project.location} ({project.province}) • {project.client_type}
                  </div>

                  <h2 style={{ fontSize: '1.2rem', fontWeight: 850, margin: '0.45rem 0' }}>
                    {project.title}
                  </h2>

                  <div className="project-specs-bar">
                    {project.depth_meters && (
                      <span className="spec-chip">Drilled Depth: {project.depth_meters}m</span>
                    )}
                    {project.yield_lph && (
                      <span className="spec-chip">
                        Tested Yield: {project.yield_lph.toLocaleString()} L/hr
                      </span>
                    )}
                    {project.solar_capacity && (
                      <span className="spec-chip">{project.solar_capacity}</span>
                    )}
                  </div>

                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: 'var(--v-text-muted)',
                      margin: 0,
                    }}
                  >
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Client Testimonials (dedicated here rather than bloating Home) */}
      {data.testimonials.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Verified Client Feedback</span>
              <h2 className="section-title">What Our Zimbabwean Clients Say</h2>
            </div>

            <div className="testimonials-grid">
              {data.testimonials.map((t) => (
                <blockquote key={t.id} className="testimonial-card" style={{ margin: 0 }}>
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '0.2rem',
                        color: 'var(--v-gold-500)',
                        marginBottom: '0.85rem',
                      }}
                    >
                      {Array.from({ length: t.rating || 5 }).map((_, idx) => (
                        <StarIcon key={idx} size={17} />
                      ))}
                    </div>
                    <p
                      style={{
                        fontSize: '0.95rem',
                        color: 'var(--v-navy-800)',
                        fontStyle: 'italic',
                        marginBottom: '1.25rem',
                      }}
                    >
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

            <div style={{ textAlign: 'center', marginTop: '2.75rem' }}>
              <Link to="/quote" className="btn btn-primary btn-lg">
                Start Your Project With a Free Site Consultation
                <ArrowRightIcon size={18} />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
