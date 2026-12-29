import { useState } from 'react'
import {
  ArrowRightIcon,
  CloseIcon,
  DrillRigIcon,
  FileDownloadIcon,
  ShieldCheckIcon,
  SunSolarIcon,
  WhatsAppIcon,
} from '../components/Icons'
import { FALLBACK_BOOTSTRAP } from '../data/fallbackBootstrap'
import { buildWhatsAppLink, resolveAssetUrl } from '../lib/api'
import { Link } from '../lib/router'
import type { BootstrapPayload, CatalogueCategory, CatalogueFlyerItem } from '../types/api'

const CATEGORY_LABELS: Record<'all' | CatalogueCategory, string> = {
  all: 'All Flyers & Catalogues',
  solar: 'Solar Catalogues',
  borehole: 'Borehole & Drilling',
  general: 'Company Overview',
}

async function triggerFileDownload(url: string, filename: string): Promise<void> {
  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error('Download fetch failed')
    const blob = await response.blob()
    const blobUrl = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = blobUrl
    anchor.download = filename
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 4000)
  } catch {
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = filename
    anchor.target = '_blank'
    anchor.rel = 'noopener noreferrer'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
  }
}

export function CataloguesPage({ data }: { data: BootstrapPayload }) {
  const flyers: CatalogueFlyerItem[] =
    data.catalogues && data.catalogues.length > 0
      ? data.catalogues
      : (FALLBACK_BOOTSTRAP.catalogues ?? [])

  const [filter, setFilter] = useState<'all' | CatalogueCategory>('all')
  const [downloadingId, setDownloadingId] = useState<string | null>(null)
  const [downloadingAll, setDownloadingAll] = useState(false)
  const [previewFlyer, setPreviewFlyer] = useState<CatalogueFlyerItem | null>(null)

  const filteredFlyers =
    filter === 'all' ? flyers : flyers.filter((item) => item.category === filter)

  const handleDownloadOne = async (flyer: CatalogueFlyerItem) => {
    setDownloadingId(flyer.id)
    await triggerFileDownload(resolveAssetUrl(flyer.image_url), flyer.download_filename)
    setDownloadingId(null)
  }

  const handleDownloadAll = async () => {
    if (downloadingAll || filteredFlyers.length === 0) return
    setDownloadingAll(true)
    for (const flyer of filteredFlyers) {
      await triggerFileDownload(resolveAssetUrl(flyer.image_url), flyer.download_filename)
      await new Promise((resolve) => window.setTimeout(resolve, 380))
    }
    setDownloadingAll(false)
  }

  return (
    <>
      <section className="section-dark" style={{ padding: '3.5rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 800 }}>
          <span className="onsite-pill" style={{ marginBottom: '0.95rem' }}>
            <ShieldCheckIcon size={14} />
            Official Brochures &amp; Price Sheets
          </span>
          <h1 className="section-title" style={{ color: '#ffffff' }}>
            Downloadable Flyers &amp; Product Catalogues
          </h1>
          <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
            Browse, inspect full-screen, or download our official solar package price sheets,
            borehole drilling rates, Class 6 vs Class 10 casing guide, and equipment catalogues
            directly to your phone or computer.
          </p>

          {filteredFlyers.length > 1 && (
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => void handleDownloadAll()}
              disabled={downloadingAll}
            >
              <FileDownloadIcon size={18} />
              {downloadingAll
                ? 'Downloading Flyers...'
                : `Download All ${filteredFlyers.length} Flyers`}
            </button>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Category Filter Tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
            <div className="pillar-tabs">
              {(Object.keys(CATEGORY_LABELS) as Array<'all' | CatalogueCategory>).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pillar-tab ${filter === cat ? 'active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat === 'solar' && <SunSolarIcon size={17} />}
                  {cat === 'borehole' && <DrillRigIcon size={17} />}
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>
          </div>

          {/* Flyers Grid */}
          <div className="catalogue-grid">
            {filteredFlyers.map((flyer) => {
              const imgSrc = resolveAssetUrl(flyer.image_url)
              const isBusy = downloadingId === flyer.id
              return (
                <article key={flyer.id} className="catalogue-card">
                  <div
                    className="catalogue-poster-frame"
                    onClick={() => setPreviewFlyer(flyer)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        setPreviewFlyer(flyer)
                      }
                    }}
                    title="Click to view full-size flyer"
                  >
                    <img src={imgSrc} alt={flyer.title} loading="lazy" />
                    <span className="catalogue-zoom-pill">Tap to Enlarge</span>
                  </div>

                  <div className="catalogue-card-body">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.35rem',
                      }}
                    >
                      <span
                        className="service-cat-tag"
                        style={{
                          color:
                            flyer.category === 'solar'
                              ? '#d97706'
                              : 'var(--v-blue-700)',
                        }}
                      >
                        {CATEGORY_LABELS[flyer.category]}
                      </span>
                      {flyer.file_size_kb ? (
                        <span style={{ fontSize: '0.74rem', color: 'var(--v-text-soft)', fontWeight: 700 }}>
                          JPEG • {flyer.file_size_kb} KB
                        </span>
                      ) : null}
                    </div>

                    <h2 style={{ fontSize: '1.15rem', fontWeight: 850, margin: '0 0 0.45rem' }}>
                      {flyer.title}
                    </h2>
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--v-text-muted)',
                        margin: '0 0 1.15rem',
                      }}
                    >
                      {flyer.subtitle}
                    </p>

                    <div className="catalogue-card-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1 }}
                        onClick={() => void handleDownloadOne(flyer)}
                        disabled={isBusy}
                      >
                        <FileDownloadIcon size={16} />
                        {isBusy ? 'Saving...' : 'Download Flyer'}
                      </button>

                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setPreviewFlyer(flyer)}
                      >
                        View
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <div
            style={{
              marginTop: '3rem',
              textAlign: 'center',
              display: 'flex',
              justifyContent: 'center',
              gap: '0.85rem',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/estimator" className="btn btn-outline btn-lg">
              Open Interactive Cost Estimator
            </Link>
            <Link to="/quote" className="btn btn-primary btn-lg">
              Book Free Site Consultation
              <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Full-Size Lightbox Modal with Direct Download & WhatsApp Inquiry */}
      {previewFlyer && (
        <div className="modal-backdrop" onClick={() => setPreviewFlyer(null)}>
          <div
            className="modal-panel"
            style={{ maxWidth: 820, padding: '1.25rem' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.85rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 900 }}>
                  {previewFlyer.title}
                </h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--v-text-muted)' }}>
                  {previewFlyer.subtitle}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setPreviewFlyer(null)}
              >
                <CloseIcon size={17} />
              </button>
            </div>

            <div
              style={{
                background: '#0f172a',
                borderRadius: 14,
                padding: '0.65rem',
                marginBottom: '1rem',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <img
                src={resolveAssetUrl(previewFlyer.image_url)}
                alt={previewFlyer.title}
                style={{
                  width: '100%',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                  borderRadius: 8,
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <a
                href={buildWhatsAppLink(
                  data.settings.whatsapp_number,
                  `Hello ${data.settings.company_name}! I just downloaded your "${previewFlyer.title}" flyer and would like to inquire.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <WhatsAppIcon size={16} />
                Ask About This Flyer on WhatsApp
              </a>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => void handleDownloadOne(previewFlyer)}
              >
                <FileDownloadIcon size={16} />
                Download Image ({previewFlyer.download_filename})
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
