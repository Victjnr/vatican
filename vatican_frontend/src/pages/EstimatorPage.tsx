import { CostEstimatorWidget } from '../components/CostEstimatorWidget'
import { ShieldCheckIcon } from '../components/Icons'
import type { BootstrapPayload } from '../types/api'

export function EstimatorPage({ data }: { data: BootstrapPayload }) {
  return (
    <>
      <section className="section-dark" style={{ padding: '3.5rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 780 }}>
          <span className="onsite-pill" style={{ marginBottom: '0.9rem' }}>
            <ShieldCheckIcon size={14} />
            {data.settings.payment_policy}
          </span>
          <h1 className="section-title" style={{ color: '#ffffff' }}>
            Borehole Depth &amp; Solar Package Cost Estimator
          </h1>
          <p className="section-subtitle">
            Customize your borehole depth, casing, solar water pump, elevated water tank, or hybrid
            home/office solar backup package below, then lock in a Free Site Consultation.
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
    </>
  )
}
