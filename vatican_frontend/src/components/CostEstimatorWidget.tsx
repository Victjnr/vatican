import { useEffect, useMemo, useState } from 'react'
import { buildWhatsAppLink } from '../lib/api'
import { useRouter } from '../lib/router'
import type {
  CompanySettings,
  EstimatorCategory,
  EstimatorPackage,
  EstimatorSnapshot,
} from '../types/api'
import { ArrowRightIcon, CheckCircleIcon, ShieldCheckIcon, WhatsAppIcon } from './Icons'

interface CostEstimatorWidgetProps {
  packages: EstimatorPackage[]
  settings: CompanySettings
}

export function CostEstimatorWidget({ packages, settings }: CostEstimatorWidgetProps) {
  const { navigate } = useRouter()
  const [categoryFilter, setCategoryFilter] = useState<'all' | EstimatorCategory>('all')

  const filteredPackages = useMemo(() => {
    if (categoryFilter === 'all') return packages
    return packages.filter((p) => p.category === categoryFilter)
  }, [packages, categoryFilter])

  const [selectedCode, setSelectedCode] = useState<string>(() => packages[0]?.code ?? '')

  useEffect(() => {
    if (
      filteredPackages.length > 0 &&
      !filteredPackages.some((p) => p.code === selectedCode)
    ) {
      setSelectedCode(filteredPackages[0].code)
    }
  }, [filteredPackages, selectedCode])

  const activePkg = useMemo(
    () =>
      filteredPackages.find((p) => p.code === selectedCode) ??
      packages.find((p) => p.code === selectedCode) ??
      packages[0],
    [filteredPackages, packages, selectedCode],
  )

  const [depthMeters, setDepthMeters] = useState<number>(
    activePkg?.default_depth_meters ?? 45,
  )
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([])

  useEffect(() => {
    if (activePkg) {
      setDepthMeters(activePkg.default_depth_meters ?? activePkg.min_depth_meters ?? 45)
      setSelectedAddonIds([])
    }
  }, [activePkg])

  if (!activePkg) {
    return null
  }

  const baseMinDepth = activePkg.min_depth_meters ?? 40
  const hasDepthControl =
    activePkg.per_meter_rate_usd !== null && activePkg.default_depth_meters !== null

  const extraMeters = hasDepthControl ? Math.max(0, depthMeters - baseMinDepth) : 0
  const extraDepthCost = hasDepthControl
    ? extraMeters * (activePkg.per_meter_rate_usd ?? 0)
    : 0

  const chosenAddons = (activePkg.optional_addons ?? []).filter((a) =>
    selectedAddonIds.includes(a.id),
  )
  const addonsTotal = chosenAddons.reduce((sum, item) => sum + Number(item.price_usd || 0), 0)
  const estimatedTotal = Number(activePkg.base_price_usd) + extraDepthCost + addonsTotal

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const snapshot: EstimatorSnapshot = {
    package_code: activePkg.code,
    package_name: activePkg.name,
    category: activePkg.category,
    depth_meters: hasDepthControl ? depthMeters : null,
    extra_depth_cost_usd: extraDepthCost,
    selected_addons: chosenAddons,
    estimated_total_usd: estimatedTotal,
  }

  const handleBookWithEstimate = () => {
    navigate('/quote', {
      state: {
        estimatorSnapshot: snapshot,
      },
    })
  }

  const waEstimateLines = [
    `Hello ${settings.company_name}! 👋`,
    `I configured an estimate on your website and would like a Free Site Consultation:`,
    `• Package: *${activePkg.name}*`,
    ...(hasDepthControl ? [`• Target Borehole Depth: *${depthMeters}m*`] : []),
    ...(chosenAddons.length > 0
      ? [`• Add-ons: ${chosenAddons.map((a) => a.label).join(', ')}`]
      : []),
    `• Estimated Budget: *$${estimatedTotal.toLocaleString()} USD*`,
    `Please advise next steps for a site visit.`,
  ]

  const waEstimateUrl = buildWhatsAppLink(
    settings.whatsapp_number,
    waEstimateLines.join('\n'),
  )

  return (
    <div>
      {/* Category Filter Pills */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
        <div className="pillar-tabs">
          {(
            [
              { key: 'all', label: 'All Packages' },
              { key: 'borehole', label: 'Borehole Drilling' },
              { key: 'solar', label: 'Solar Systems' },
              { key: 'combo', label: 'Turnkey Borehole + Solar' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`pillar-tab ${categoryFilter === tab.key ? 'active' : ''}`}
              onClick={() => setCategoryFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="estimator-shell">
        {/* Left Configurator */}
        <div>
          <h3 style={{ margin: '0 0 0.85rem', fontSize: '1.08rem', fontWeight: 800 }}>
            1. Select Base Package
          </h3>
          <div className="package-selector-grid">
            {filteredPackages.map((pkg) => {
              const isSelected = pkg.code === activePkg.code
              return (
                <button
                  key={pkg.code}
                  type="button"
                  className={`pkg-option-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedCode(pkg.code)}
                >
                  {pkg.badge_text && <span className="pkg-badge">{pkg.badge_text}</span>}
                  <div style={{ fontWeight: 800, fontSize: '1.02rem', color: 'var(--v-navy-900)' }}>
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
                      marginTop: '0.4rem',
                    }}
                  >
                    <span style={{ fontSize: '1.22rem', fontWeight: 900, color: 'var(--v-blue-700)' }}>
                      ${Number(pkg.base_price_usd).toLocaleString()}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--v-text-soft)', fontWeight: 700 }}>
                      {pkg.min_depth_meters ? `Base ${pkg.min_depth_meters}m` : 'Installed'}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Step 2: Borehole Depth Slider (if applicable) */}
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
                    2. Adjust Target Borehole Depth
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--v-text-muted)', margin: '0.2rem 0 0' }}>
                    First {baseMinDepth}m included in base package (${activePkg.per_meter_rate_usd}/m
                    beyond {baseMinDepth}m)
                  </p>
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
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem',
                  color: 'var(--v-text-soft)',
                  fontWeight: 700,
                }}
              >
                <span>{baseMinDepth}m (Standard Base)</span>
                <span>{Math.round(((baseMinDepth + (activePkg.max_depth_meters ?? 120)) / 2) / 5) * 5}m</span>
                <span>{activePkg.max_depth_meters ?? 120}m (Deep Rock)</span>
              </div>
            </div>
          )}

          {/* Included Equipment */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid var(--v-border)',
              borderRadius: 'var(--v-radius-md)',
              padding: '1.3rem 1.4rem',
              marginBottom: '1.5rem',
            }}
          >
            <div
              style={{
                fontSize: '0.82rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--v-blue-700)',
                marginBottom: '0.6rem',
              }}
            >
              Included in {activePkg.name}
            </div>
            <ul className="feature-list" style={{ margin: 0 }}>
              {(activePkg.included_items ?? []).map((item) => (
                <li key={item}>
                  <CheckCircleIcon size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step 3: Optional Add-ons */}
          {(activePkg.optional_addons ?? []).length > 0 && (
            <div>
              <h3 style={{ margin: '0 0 0.75rem', fontSize: '1.05rem', fontWeight: 800 }}>
                {hasDepthControl ? '3.' : '2.'} Optional Equipment &amp; Add-ons
              </h3>
              <div className="addon-grid">
                {activePkg.optional_addons.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id)
                  return (
                    <label
                      key={addon.id}
                      className={`addon-row ${checked ? 'checked' : ''}`}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          style={{ width: 18, height: 18, accentColor: 'var(--v-blue-600)' }}
                        />
                        <span style={{ fontWeight: 650, fontSize: '0.92rem' }}>{addon.label}</span>
                      </div>
                      <span style={{ fontWeight: 850, color: 'var(--v-blue-700)', whiteSpace: 'nowrap' }}>
                        +${Number(addon.price_usd).toLocaleString()}
                      </span>
                    </label>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Live Estimate Summary Card */}
        <aside className="estimator-summary-card">
          <div className="onsite-pill" style={{ marginBottom: '1rem' }}>
            <ShieldCheckIcon size={14} />
            {settings.payment_policy}
          </div>
          <div style={{ fontSize: '0.82rem', color: '#93c5fd', fontWeight: 700, textTransform: 'uppercase' }}>
            Estimated Turnkey Investment
          </div>
          <div className="summary-total-usd">${estimatedTotal.toLocaleString()} USD</div>
          <p style={{ fontSize: '0.82rem', color: '#cbd5e1', margin: '0 0 1.25rem' }}>
            Guide estimate including materials &amp; professional installation. Final quotation is
            confirmed after our <strong>Free Site Consultation</strong>.
          </p>

          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.14)',
              borderBottom: '1px solid rgba(255,255,255,0.14)',
              padding: '1rem 0',
              marginBottom: '1.35rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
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
                  Target Depth: {depthMeters}m ({extraMeters > 0 ? `+${extraMeters}m extra` : 'base'})
                </span>
                <strong>+${extraDepthCost.toLocaleString()}</strong>
              </div>
            )}

            {chosenAddons.map((addon) => (
              <div
                key={addon.id}
                style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}
              >
                <span style={{ color: '#cbd5e1' }}>{addon.label}</span>
                <strong>+${Number(addon.price_usd).toLocaleString()}</strong>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              type="button"
              className="btn btn-gold btn-lg"
              style={{ width: '100%' }}
              onClick={handleBookWithEstimate}
            >
              Book Free Site Consultation
              <ArrowRightIcon size={18} />
            </button>

            <a
              href={waEstimateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ width: '100%' }}
            >
              <WhatsAppIcon size={18} />
              Send Estimate via WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
