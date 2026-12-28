import { CostEstimatorWidget } from '../components/CostEstimatorWidget'
import { CheckCircleIcon, ShieldCheckIcon } from '../components/Icons'
import type { BootstrapPayload } from '../types/api'

const SOLAR_CONFIG_MATRIX = [
  { size: '3.5 kVA', panels: '4 – 5 × 550W Panels', batteries: '1 × 5.12kWh Lithium' },
  { size: '4.2 kVA', panels: '5 – 6 × 550W Panels', batteries: '1 × 5.12kWh Lithium' },
  { size: '5 kVA', panels: '6 – 8 × 550W Panels', batteries: '1 – 2 × 5.12kWh Lithium' },
  { size: '6.2 kVA', panels: '8 – 10 × 550W Panels', batteries: '2 × 5.12kWh Lithium' },
  { size: '8 kVA', panels: '10 – 12 × 550W Panels', batteries: '2 – 3 × 5.12kWh Lithium' },
  { size: '10 kVA', panels: '12 – 14 × 550W Panels', batteries: '3 – 4 × 5.12kWh Lithium' },
]

export function EstimatorPage({ data }: { data: BootstrapPayload }) {
  return (
    <>
      <section className="section-dark" style={{ padding: '3.5rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 800 }}>
          <span className="onsite-pill" style={{ marginBottom: '0.9rem' }}>
            <ShieldCheckIcon size={14} />
            Payment on Site Before Installation Begins
          </span>
          <h1 className="section-title" style={{ color: '#ffffff' }}>
            Official Solar Catalogue (1 kVA – 10 kVA) &amp; Borehole Guide
          </h1>
          <p className="section-subtitle">
            Browse our official 1 kVA to 10 kVA solar installation quotation packages ($650 –
            $4,000 USD), hardware configurations, and Class 6 vs Class 10 borehole casing guide.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CostEstimatorWidget
            packages={data.estimator_packages}
            settings={data.settings}
          />
        </div>
      </section>

      {/* Official Solar Products Catalogue Matrix & Trusted Brands (from Flyer 3) */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Solar Products Catalogue</span>
            <h2 className="section-title">System Configurations &amp; Trusted Brands We Stock</h2>
            <p className="section-subtitle">
              Genuine high-efficiency inverters, 430W–620W monocrystalline panels, and 24V/48V
              (51.2V 100Ah = 5.12kWh) lithium batteries.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: '1.75rem',
              alignItems: 'start',
            }}
          >
            {/* Left: Configuration Matrix Table */}
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>System Size</th>
                    <th>Solar Panels (550W)</th>
                    <th>Lithium Battery (5.12kWh)</th>
                  </tr>
                </thead>
                <tbody>
                  {SOLAR_CONFIG_MATRIX.map((row) => (
                    <tr key={row.size}>
                      <td style={{ fontWeight: 850, color: 'var(--v-navy-900)' }}>{row.size}</td>
                      <td>{row.panels}</td>
                      <td>{row.batteries}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Right: Stocked Brands & Accessories */}
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div className="kpi-card">
                <div className="kpi-label" style={{ color: 'var(--v-blue-700)', marginBottom: '0.45rem' }}>
                  Hybrid Inverters
                </div>
                <div style={{ fontWeight: 850, fontSize: '1.05rem' }}>
                  Deye • SUMRY • MUST • Growatt
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-label" style={{ color: 'var(--v-blue-700)', marginBottom: '0.45rem' }}>
                  Solar Panels (430W – 620W)
                </div>
                <div style={{ fontWeight: 850, fontSize: '1.05rem' }}>
                  Longi • Jinko • JA Solar • Canadian Solar • Aiko
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-label" style={{ color: 'var(--v-blue-700)', marginBottom: '0.45rem' }}>
                  Lithium Batteries (24V &amp; 48V / 5.12kWh)
                </div>
                <div style={{ fontWeight: 850, fontSize: '1.05rem' }}>
                  Deye • Dyness • SVOLT • Must • Pylontech • Sumry
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-label" style={{ color: 'var(--v-green-600)', marginBottom: '0.55rem' }}>
                  Other Solar Accessories Supplied &amp; Installed
                </div>
                <ul className="feature-list" style={{ margin: 0 }}>
                  <li>
                    <CheckCircleIcon size={16} />
                    <span>Solar Cables &amp; MC4 Connectors</span>
                  </li>
                  <li>
                    <CheckCircleIcon size={16} />
                    <span>DC &amp; AC Breakers, Surge Protection &amp; Changeover Switches</span>
                  </li>
                  <li>
                    <CheckCircleIcon size={16} />
                    <span>Mounting Rails, Roof/Ground Brackets &amp; Full Maintenance</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
