import { useEffect, useMemo, useState } from 'react'
import { buildWhatsAppLink, resolveAssetUrl } from '../lib/api'
import { Link, useRouter } from '../lib/router'
import type {
  CompanySettings,
  EstimatorPackage,
  EstimatorSnapshot,
} from '../types/api'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CloseIcon,
  DrillRigIcon,
  ShieldCheckIcon,
  SunSolarIcon,
  WhatsAppIcon,
} from './Icons'

interface CostEstimatorWidgetProps {
  packages: EstimatorPackage[]
  settings: CompanySettings
}

export function CostEstimatorWidget({ packages, settings }: CostEstimatorWidgetProps) {
  const { navigate } = useRouter()
  const [mode, setMode] = useState<'solar' | 'borehole'>('solar')
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string } | null>(null)

  const modePackages = useMemo(() => {
    if (mode === 'solar') {
      return packages.filter((p) => p.category === 'solar' || p.category === 'combo')
    }
    return packages.filter((p) => p.category === 'borehole')
  }, [packages, mode])

  const [selectedCode, setSelectedCode] = useState<string>(
    () => modePackages.find((p) => p.code === 'solar-pkg-4kva')?.code ?? modePackages[0]?.code ?? '',
  )

  useEffect(() => {
    if (
      modePackages.length > 0 &&
      !modePackages.some((p) => p.code === selectedCode)
    ) {
      setSelectedCode(
        mode === 'solar'
          ? (modePackages.find((p) => p.code === 'solar-pkg-4kva')?.code ?? modePackages[0].code)
          : modePackages[0].code,
      )
    }
  }, [modePackages, selectedCode, mode])

  const activePkg = useMemo(
    () => modePackages.find((p) => p.code === selectedCode) ?? modePackages[0],
    [modePackages, selectedCode],
  )

  const [depthMeters, setDepthMeters] = useState<number>(
    activePkg?.default_depth_meters ?? 45,
  )

  useEffect(() => {
    if (activePkg) {
      setDepthMeters(activePkg.default_depth_meters ?? activePkg.min_depth_meters ?? 45)
    }
  }, [activePkg])

  const baseMinDepth = activePkg?.min_depth_meters ?? 40
  const hasDepthControl =
    activePkg !== undefined &&
    activePkg.per_meter_rate_usd !== null &&
    activePkg.default_depth_meters !== null

  const extraMeters = hasDepthControl ? Math.max(0, depthMeters - baseMinDepth) : 0
  const extraDepthCost =
    hasDepthControl && activePkg ? extraMeters * (activePkg.per_meter_rate_usd ?? 0) : 0
  const estimatedTotal = activePkg ? Number(activePkg.base_price_usd) + extraDepthCost : 0

  const handleBookWithEstimate = () => {
    if (!activePkg) return
    const snapshot: EstimatorSnapshot = {
      package_code: activePkg.code,
      package_name: activePkg.name,
      category: activePkg.category,
      depth_meters: hasDepthControl ? depthMeters : null,
      extra_depth_cost_usd: extraDepthCost,
      selected_addons: [],
      estimated_total_usd: estimatedTotal,
    }
    navigate('/quote', {
      state: {
        estimatorSnapshot: snapshot,
      },
    })
  }

  const waSolarUrl = activePkg
    ? buildWhatsAppLink(
        settings.whatsapp_number,
        [
          `Hello ${settings.company_name}! 👋`,
          `I selected a package from your official quotation catalogue:`,
          `• Package: *${activePkg.name}*`,
          ...(hasDepthControl ? [`• Target Drilling Depth: *${depthMeters}m*`] : []),
          ...(activePkg.system_capacity_label
            ? [`• Specification: ${activePkg.system_capacity_label}`]
            : []),
          `• Catalogue Price: *$${estimatedTotal.toLocaleString()} USD*`,
          `Please assist me with a site assessment and quotation.`,
        ].join('\n'),
      )
    : '#'

  const waBoreholeUrl = buildWhatsAppLink(
    settings.whatsapp_number,
    `Hello ${settings.company_name}! 👋\nI would like to request a geological site assessment and borehole drilling quotation (Class 6 / Class 10 casing & pump sizing).`,
  )

  return (
    <div>
      {/* Division Switcher */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
        <div className="pillar-tabs">
          <button
            type="button"
            className={`pillar-tab ${mode === 'solar' ? 'active' : ''}`}
            onClick={() => setMode('solar')}
          >
            <SunSolarIcon size={18} />
            Solar Packages (1 kVA – 10 kVA)
          </button>
          <button
            type="button"
            className={`pillar-tab ${mode === 'borehole' ? 'active' : ''}`}
            onClick={() => setMode('borehole')}
          >
            <DrillRigIcon size={18} />
            Borehole Drilling &amp; Casing Guide
          </button>
        </div>
      </div>

      {activePkg && (
        <div className="estimator-shell" style={{ marginBottom: mode === 'borehole' ? '2rem' : 0 }}>
          {/* Left: Official Catalogue Grid */}
          <div>
            <h3 style={{ margin: '0 0 0.85rem', fontSize: '1.08rem', fontWeight: 850 }}>
              {mode === 'solar'
                ? 'Select Your Solar System Size (1 kVA to 10 kVA)'
                : 'Select Borehole Casing Class & Target Drilling Depth'}
            </h3>

            <div className="package-selector-grid">
              {modePackages.map((pkg) => {
                const isSelected = pkg.code === activePkg.code
                return (
                  <button
                    key={pkg.code}
                    type="button"
                    className={`pkg-option-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedCode(pkg.code)}
                  >
                    {pkg.image_url && (
                      <div className="pkg-card-img-wrap">
                        <img
                          src={resolveAssetUrl(pkg.image_url)}
                          alt={pkg.name}
                          loading="lazy"
                        />
                      </div>
                    )}
                    {pkg.badge_text && <span className="pkg-badge">{pkg.badge_text}</span>}
                    <div style={{ fontWeight: 850, fontSize: '1.04rem', color: 'var(--v-navy-900)' }}>
                      {pkg.name}
                    </div>
                    {pkg.subtitle && (
                      <div
                        style={{
                          fontSize: '0.82rem',
                          color: 'var(--v-text-muted)',
                          margin: '0.35rem 0 0.7rem',
                        }}
                      >
                        {pkg.subtitle}
                      </div>
                    )}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        justifyContent: 'space-between',
                        marginTop: 'auto',
                        paddingTop: '0.4rem',
                      }}
                    >
                      <span style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--v-blue-700)' }}>
                        ${Number(pkg.base_price_usd).toLocaleString()}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--v-text-soft)', fontWeight: 700 }}>
                        {pkg.min_depth_meters ? `First ${pkg.min_depth_meters}m` : 'USD Installed'}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            {hasDepthControl && (
              <div className="depth-slider-box">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>
                      Target Borehole Depth
                    </h3>
                  </div>
                  <div
                    style={{
                      background: 'var(--v-blue-100)',
                      color: 'var(--v-blue-800)',
                      padding: '0.45rem 0.95rem',
                      borderRadius: 12,
                      fontWeight: 900,
                      fontSize: '1.2rem',
                    }}
                  >
                    {depthMeters} Metres
                  </div>
                </div>
                <input
                  type="range"
                  className="depth-range"
                  min={baseMinDepth}
                  max={activePkg.max_depth_meters ?? 120}
                  step={5}
                  value={depthMeters}
                  onChange={(e) => setDepthMeters(Number(e.target.value))}
                  aria-label="Target borehole depth in metres"
                />
              </div>
            )}

            {/* Selected Solar System Image Showcase (only shown when Admin has uploaded an image) */}
            {activePkg.image_url && (
              <div className="active-pkg-visual-box">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 850,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: 'var(--v-blue-700)',
                    }}
                  >
                    {activePkg.name} — System Preview
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      setLightboxImage({
                        url: resolveAssetUrl(activePkg.image_url),
                        title: activePkg.name,
                      })
                    }
                  >
                    View Full Image
                  </button>
                </div>
                <div
                  className="active-pkg-img-frame"
                  onClick={() =>
                    setLightboxImage({
                      url: resolveAssetUrl(activePkg.image_url),
                      title: activePkg.name,
                    })
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setLightboxImage({
                        url: resolveAssetUrl(activePkg.image_url),
                        title: activePkg.name,
                      })
                    }
                  }}
                >
                  <img
                    src={resolveAssetUrl(activePkg.image_url)}
                    alt={activePkg.name}
                  />
                </div>
              </div>
            )}

            {/* Official Flyer "PACKAGE INCLUDES" */}
            <div
              style={{
                background: '#ffffff',
                border: '1px solid var(--v-border)',
                borderRadius: 'var(--v-radius-md)',
                padding: '1.35rem 1.45rem',
              }}
            >
              <div
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 850,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--v-green-600)',
                  marginBottom: '0.65rem',
                }}
              >
                Every Package Includes ({activePkg.name})
              </div>
              {activePkg.system_capacity_label && (
                <div
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 750,
                    color: 'var(--v-navy-900)',
                    marginBottom: '0.75rem',
                    padding: '0.5rem 0.75rem',
                    background: 'var(--v-blue-50)',
                    borderRadius: 8,
                  }}
                >
                  {activePkg.system_capacity_label}
                </div>
              )}
              <ul className="feature-list" style={{ margin: 0 }}>
                {(activePkg.included_items ?? []).map((item) => (
                  <li key={item}>
                    <CheckCircleIcon size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Live Quotation Summary Card */}
          <aside className="estimator-summary-card">
            <div className="onsite-pill" style={{ marginBottom: '1rem' }}>
              <ShieldCheckIcon size={14} />
              Payment on Site Before Installation Begins
            </div>

            {activePkg.image_url && (
              <div
                className="summary-pkg-thumb"
                onClick={() =>
                  setLightboxImage({
                    url: resolveAssetUrl(activePkg.image_url),
                    title: activePkg.name,
                  })
                }
                title="Click to enlarge package photo"
              >
                <img src={resolveAssetUrl(activePkg.image_url)} alt={activePkg.name} />
              </div>
            )}

            <div
              style={{
                fontSize: '0.82rem',
                color: '#93c5fd',
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              Official Catalogue Quotation
            </div>
            <div className="summary-total-usd">${estimatedTotal.toLocaleString()} USD</div>
            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 800,
                color: '#fde047',
                marginBottom: '0.65rem',
              }}
            >
              Quotation Valid: 14 Days from Date of Issue
            </div>
            <p style={{ fontSize: '0.82rem', color: '#cbd5e1', margin: '0 0 1.2rem' }}>
              Prices are indicative and may vary depending on site conditions and chosen equipment
              brands (Deye, Sumry, Must, Growatt).
            </p>

            <div
              style={{
                borderTop: '1px solid rgba(255,255,255,0.14)',
                borderBottom: '1px solid rgba(255,255,255,0.14)',
                padding: '1rem 0',
                marginBottom: '1.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                fontSize: '0.88rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                <span style={{ color: '#e2e8f0' }}>{activePkg.name}</span>
                <strong>${Number(activePkg.base_price_usd).toLocaleString()}</strong>
              </div>
              {hasDepthControl && (
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                  <span style={{ color: '#cbd5e1' }}>
                    Depth: {depthMeters}m ({extraMeters > 0 ? `+${extraMeters}m × $${activePkg.per_meter_rate_usd}/m` : `first ${baseMinDepth}m`})
                  </span>
                  <strong>+${extraDepthCost.toLocaleString()}</strong>
                </div>
              )}
              {activePkg.system_capacity_label && (
                <div style={{ fontSize: '0.8rem', color: '#93c5fd' }}>
                  {activePkg.system_capacity_label}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn btn-gold btn-lg"
                style={{ width: '100%' }}
                onClick={handleBookWithEstimate}
              >
                Request This Package
                <ArrowRightIcon size={18} />
              </button>

              <a
                href={waSolarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%' }}
              >
                <WhatsAppIcon size={18} />
                Order / Inquire on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Borehole Drilling & Class 6 vs Class 10 Casing Advisory Tab */}
      {mode === 'borehole' && (
        <div className="form-card">
          <div style={{ maxWidth: 780, margin: '0 auto 1.75rem', textAlign: 'center' }}>
            <span className="eyebrow">Know Your Borehole Casing</span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, margin: '0 0 0.55rem' }}>
              Geology-Tailored Borehole Drilling: Class 6 vs Class 10 Casing
            </h3>
            <p style={{ color: 'var(--v-text-muted)', fontSize: '0.95rem', margin: 0 }}>
              The right borehole budget and casing specification depend on your ground geology,
              drilling depth, and borehole design. <strong>Do not choose by price alone</strong>—ask
              our drilling team for a site assessment first.
            </p>
          </div>

          <div className="form-grid-2" style={{ marginBottom: '1.6rem' }}>
            <div
              style={{
                border: '1.5px solid var(--v-border)',
                borderRadius: 16,
                padding: '1.4rem',
                background: 'var(--v-bg)',
              }}
            >
              <div
                style={{
                  fontWeight: 900,
                  fontSize: '1.12rem',
                  color: 'var(--v-blue-700)',
                  marginBottom: '0.25rem',
                }}
              >
                CLASS 6 CASING (140mm ≈ 3.3mm wall)
              </div>
              <div
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--v-text-soft)',
                  marginBottom: '0.85rem',
                  fontWeight: 700,
                }}
              >
                Economical Standard Option
              </div>
              <ul className="feature-list" style={{ margin: 0 }}>
                <li>
                  <CheckCircleIcon size={16} />
                  <span>Thinner pipe wall (approx. 3.3 mm on 140 mm casing)</span>
                </li>
                <li>
                  <CheckCircleIcon size={16} />
                  <span>Lower resistance to external ground pressure</span>
                </li>
                <li>
                  <CheckCircleIcon size={16} />
                  <span>More economical option where stable ground conditions allow</span>
                </li>
              </ul>
            </div>

            <div
              style={{
                border: '2px solid var(--v-blue-600)',
                borderRadius: 16,
                padding: '1.4rem',
                background: 'var(--v-blue-50)',
              }}
            >
              <div
                style={{
                  fontWeight: 900,
                  fontSize: '1.12rem',
                  color: 'var(--v-blue-800)',
                  marginBottom: '0.25rem',
                }}
              >
                CLASS 10 CASING (140mm ≈ 4.4mm wall)
              </div>
              <div
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--v-green-600)',
                  marginBottom: '0.85rem',
                  fontWeight: 800,
                }}
              >
                Heavy-Duty Structural Option
              </div>
              <ul className="feature-list" style={{ margin: 0 }}>
                <li>
                  <CheckCircleIcon size={16} />
                  <span>Thicker, stronger pipe wall (approx. 4.4 mm on 140 mm casing)</span>
                </li>
                <li>
                  <CheckCircleIcon size={16} />
                  <span>Superior resistance to external ground pressure &amp; deformation</span>
                </li>
                <li>
                  <CheckCircleIcon size={16} />
                  <span>Heavy-duty choice for demanding or collapsible ground conditions</span>
                </li>
              </ul>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '0.85rem',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/quote?category=borehole" className="btn btn-primary btn-lg">
              Request Borehole Drilling Quotation
              <ArrowRightIcon size={18} />
            </Link>
            <a
              href={waBoreholeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <WhatsAppIcon size={19} />
              Ask Our Drilling Team on WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Full-Screen Package Image Lightbox */}
      {lightboxImage && (
        <div className="modal-backdrop" onClick={() => setLightboxImage(null)}>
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
                marginBottom: '0.85rem',
              }}
            >
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 850 }}>
                {lightboxImage.title}
              </h3>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setLightboxImage(null)}
              >
                <CloseIcon size={17} />
              </button>
            </div>
            <img
              src={lightboxImage.url}
              alt={lightboxImage.title}
              style={{
                width: '100%',
                maxHeight: '76vh',
                objectFit: 'contain',
                borderRadius: 12,
                background: '#f8fafc',
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
