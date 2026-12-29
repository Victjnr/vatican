import { useState, type ReactNode } from 'react'
import { buildWhatsAppLink } from '../lib/api'
import { Link, useRouter } from '../lib/router'
import type { CompanySettings } from '../types/api'
import {
  CloseIcon,
  DownloadAppIcon,
  FacebookIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PhoneCallIcon,
  ShieldCheckIcon,
  TikTokIcon,
  WaterDropIcon,
  WhatsAppIcon,
} from './Icons'
import { InstallPwaBanner, usePwaInstall } from './InstallPwaPrompt'

interface PublicLayoutProps {
  settings: CompanySettings
  children: ReactNode
}

export function PublicLayout({ settings, children }: PublicLayoutProps) {
  const { pathname } = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const pwa = usePwaInstall()

  const waDefaultUrl = buildWhatsAppLink(
    settings.whatsapp_number,
    `Hello ${settings.company_name}! I would like to inquire about a Free Site Consultation for Borehole Drilling / Solar Installation.`,
  )

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'Cost Estimator', to: '/estimator' },
    { label: 'Catalogues', to: '/catalogues' },
    { label: 'Projects', to: '/projects' },
    { label: 'Track Quote', to: '/track' },
    { label: 'Contact', to: '/contact' },
  ]

  const hideFloatingWa = pathname === '/quote' || pathname === '/track'

  return (
    <>
      {/* Install as Mobile App (PWA) Prompt & Helper */}
      <InstallPwaBanner
        companyName={settings.short_name ? `${settings.short_name} Solar & Boreholes` : settings.company_name}
        isInstalled={pwa.isInstalled}
        bannerDismissed={pwa.bannerDismissed}
        hasNativePrompt={pwa.hasNativePrompt}
        isIos={pwa.isIos}
        showManualGuide={pwa.showManualGuide}
        onInstallClick={() => void pwa.triggerInstall()}
        onDismissBanner={pwa.dismissBanner}
        onCloseGuide={() => pwa.setShowManualGuide(false)}
      />

      {/* Top Contact & On-Site Payment Policy Bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-items">
            <span className="onsite-pill">
              <ShieldCheckIcon size={14} />
              {settings.payment_policy}
            </span>
            <span className="topbar-item">
              <MapPinIcon size={14} />
              {settings.address} ({settings.coverage_badge})
            </span>
          </div>
          <div className="topbar-items">
            <span className="topbar-item">
              <PhoneCallIcon size={14} />
              <a href={`tel:${settings.phone_primary.replace(/\s+/g, '')}`}>
                {settings.phone_primary}
              </a>
              {settings.phone_secondary && settings.phone_secondary !== settings.phone_primary && (
                <>
                  {' / '}
                  <a href={`tel:${settings.phone_secondary.replace(/\s+/g, '')}`}>
                    {settings.phone_secondary}
                  </a>
                </>
              )}
            </span>
            <span className="topbar-item">
              <MailIcon size={14} />
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </span>
            <span className="topbar-socials">
              <a
                href={settings.facebook_url || 'https://www.facebook.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="topbar-social-link facebook"
                aria-label="Visit Vatican Boreholes on Facebook"
                title="Facebook"
              >
                <FacebookIcon size={14} />
              </a>
              <a
                href={settings.tiktok_url || 'https://www.tiktok.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="topbar-social-link tiktok"
                aria-label="Visit Vatican Boreholes on TikTok"
                title="TikTok"
              >
                <TikTokIcon size={14} />
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
            <div className="brand-emblem">
              <span className="brand-emblem-sun" />
              <WaterDropIcon size={25} />
            </div>
            <div className="brand-text">
              <span className="brand-name">{settings.short_name || 'VATICAN'}</span>
              <span className="brand-sub">Boreholes &amp; Solar System</span>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`nav-link ${pathname === item.to ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions nav-actions-desktop">
            {!pwa.isInstalled && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => void pwa.triggerInstall()}
                title="Install Vatican App on your device"
              >
                <DownloadAppIcon size={16} />
                Install App
              </button>
            )}
            <a
              href={waDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <WhatsAppIcon size={17} />
              WhatsApp
            </a>
            <Link to="/quote" className="btn btn-primary btn-sm">
              Free Site Consultation
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mobile-drawer">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`nav-link ${pathname === item.to ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
              {!pwa.isInstalled && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setMobileOpen(false)
                    void pwa.triggerInstall()
                  }}
                >
                  <DownloadAppIcon size={16} />
                  Install Mobile App
                </button>
              )}
              <a
                href={waDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
                style={{ flex: 1 }}
              >
                <WhatsAppIcon size={17} />
                WhatsApp Us
              </a>
              <Link
                to="/quote"
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
                onClick={() => setMobileOpen(false)}
              >
                Book Free Consultation
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-logo" style={{ marginBottom: '1rem' }}>
                <div className="brand-emblem">
                  <span className="brand-emblem-sun" />
                  <WaterDropIcon size={24} />
                </div>
                <div className="brand-text">
                  <span className="brand-name" style={{ color: '#38bdf8' }}>
                    {settings.short_name || 'VATICAN'}
                  </span>
                  <span
                    className="brand-sub"
                    style={{ background: 'rgba(56, 189, 248, 0.16)', color: '#e0f2fe' }}
                  >
                    Boreholes &amp; Solar System
                  </span>
                </div>
              </div>
              <p style={{ fontSize: '0.92rem', margin: '0 0 0.9rem', color: '#cbd5e1' }}>
                {settings.tagline}. {settings.quality_promise}
              </p>
              <div className="onsite-pill" style={{ marginBottom: '0.75rem' }}>
                {settings.payment_policy}
              </div>
              <div style={{ fontSize: '0.84rem', color: '#86efac', fontWeight: 700 }}>
                ✓ {settings.coverage_badge}
              </div>
            </div>

            <div>
              <h3 className="footer-heading">Borehole Services</h3>
              <ul className="footer-links">
                <li>
                  <Link to="/services?tab=borehole">Geophysical Surveys</Link>
                </li>
                <li>
                  <Link to="/services?tab=borehole">Borehole Drilling &amp; Casing</Link>
                </li>
                <li>
                  <Link to="/services?tab=borehole">Submersible Pump Installation</Link>
                </li>
                <li>
                  <Link to="/services?tab=borehole">Borehole Flushing &amp; Maintenance</Link>
                </li>
                <li>
                  <Link to="/services?tab=borehole">Water Testing Analysis</Link>
                </li>
                <li>
                  <Link to="/services?tab=borehole">Elevated Tank Installation</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Solar Solutions</h3>
              <ul className="footer-links">
                <li>
                  <Link to="/services?tab=solar">Solar Pumping Systems</Link>
                </li>
                <li>
                  <Link to="/services?tab=solar">Home &amp; Office Solar Solutions</Link>
                </li>
                <li>
                  <Link to="/services?tab=solar">Lithium Backup Power Systems</Link>
                </li>
                <li>
                  <Link to="/services?tab=solar">LED Solar Street Lights</Link>
                </li>
                <li>
                  <Link to="/services?tab=solar">System Maintenance &amp; Repair</Link>
                </li>
                <li>
                  <Link to="/estimator">Interactive Package Estimator</Link>
                </li>
                <li>
                  <Link to="/catalogues">Downloadable Flyers &amp; Catalogues</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Our Contact Details</h3>
              <ul className="footer-links">
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <PhoneCallIcon size={16} style={{ marginTop: 3, color: '#38bdf8', flexShrink: 0 }} />
                  <div>
                    <a href={`tel:${settings.phone_primary.replace(/\s+/g, '')}`}>
                      {settings.phone_primary}
                    </a>
                    {settings.phone_secondary &&
                      settings.phone_secondary !== settings.phone_primary && (
                        <>
                          <br />
                          <a href={`tel:${settings.phone_secondary.replace(/\s+/g, '')}`}>
                            {settings.phone_secondary}
                          </a>
                        </>
                      )}
                  </div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <MapPinIcon size={16} style={{ marginTop: 3, color: '#facc15', flexShrink: 0 }} />
                  <span>{settings.address}</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <MailIcon size={16} style={{ marginTop: 3, color: '#38bdf8', flexShrink: 0 }} />
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </li>
                <li style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '0.35rem' }}>
                  {settings.working_hours}
                </li>
                <li style={{ marginTop: '0.55rem' }}>
                  <div className="social-links-row">
                    <a
                      href={settings.facebook_url || 'https://www.facebook.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon-btn facebook"
                      aria-label="Follow us on Facebook"
                      title="Follow us on Facebook"
                    >
                      <FacebookIcon size={18} />
                    </a>
                    <a
                      href={settings.tiktok_url || 'https://www.tiktok.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon-btn tiktok"
                      aria-label="Follow us on TikTok"
                      title="Follow us on TikTok"
                    >
                      <TikTokIcon size={18} />
                    </a>
                    <a
                      href={waDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon-btn"
                      style={{ background: 'rgba(37, 211, 102, 0.16)', borderColor: 'rgba(37, 211, 102, 0.4)', color: '#4ade80' }}
                      aria-label="Chat on WhatsApp"
                      title="Chat on WhatsApp"
                    >
                      <WhatsAppIcon size={18} />
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.1)',
              paddingTop: '1.35rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.8rem',
              fontSize: '0.84rem',
              color: '#94a3b8',
            }}
          >
            <span>
              © 2026 {settings.company_name}. All rights reserved.
            </span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Direct Quick-Chat (hidden on /quote & /track where inline WhatsApp actions exist) */}
      {!hideFloatingWa && (
        <a
          href={waDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-wa"
          aria-label="Chat with Vatican Boreholes & Solar on WhatsApp"
        >
          <WhatsAppIcon size={22} />
          <span>Chat on WhatsApp</span>
        </a>
      )}
    </>
  )
}
