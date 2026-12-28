import { useCallback, useEffect, useState } from 'react'
import { CloseIcon, DownloadAppIcon, WaterDropIcon } from './Icons'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

const DISMISS_STORAGE_KEY = 'vatican_pwa_banner_dismissed'

function checkIsStandalone(): boolean {
  if (typeof window === 'undefined') return false
  const nav = window.navigator as Navigator & { standalone?: boolean }
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    Boolean(nav.standalone)
  )
}

function checkIsIos(): boolean {
  if (typeof window === 'undefined') return false
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent)
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState<boolean>(checkIsStandalone)
  const [showManualGuide, setShowManualGuide] = useState(false)
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(DISMISS_STORAGE_KEY) === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
    }

    const handleInstalled = () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
      setShowManualGuide(false)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const triggerInstall = useCallback(async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt()
      const choice = await deferredPrompt.userChoice
      if (choice.outcome === 'accepted') {
        setDeferredPrompt(null)
      }
      return
    }
    // Fallback guide for iOS Safari or non-HTTPS LAN IP preview
    setShowManualGuide(true)
  }, [deferredPrompt])

  const dismissBanner = useCallback(() => {
    setBannerDismissed(true)
    try {
      sessionStorage.setItem(DISMISS_STORAGE_KEY, '1')
    } catch {
      // Ignore storage errors
    }
  }, [])

  return {
    isInstalled,
    hasNativePrompt: Boolean(deferredPrompt),
    isIos: checkIsIos(),
    bannerDismissed,
    showManualGuide,
    setShowManualGuide,
    triggerInstall,
    dismissBanner,
  }
}

interface InstallPwaBannerProps {
  companyName: string
  isInstalled: boolean
  bannerDismissed: boolean
  hasNativePrompt: boolean
  isIos: boolean
  showManualGuide: boolean
  onInstallClick: () => void
  onDismissBanner: () => void
  onCloseGuide: () => void
}

export function InstallPwaBanner({
  companyName,
  isInstalled,
  bannerDismissed,
  hasNativePrompt,
  isIos,
  showManualGuide,
  onInstallClick,
  onDismissBanner,
  onCloseGuide,
}: InstallPwaBannerProps) {
  if (isInstalled) return null

  const showTopInstallStrip = !bannerDismissed && (hasNativePrompt || isIos)

  return (
    <>
      {showTopInstallStrip && (
        <div className="pwa-install-strip" role="region" aria-label="Install Mobile App">
          <div className="container pwa-install-inner">
            <div className="pwa-install-info">
              <div className="pwa-mini-icon">
                <WaterDropIcon size={18} />
              </div>
              <div>
                <div className="pwa-install-title">Install {companyName} App</div>
                <div className="pwa-install-sub">
                  Quick 1-tap access from your phone home screen
                </div>
              </div>
            </div>

            <div className="pwa-install-actions">
              <button
                type="button"
                className="btn btn-gold btn-sm"
                onClick={onInstallClick}
              >
                <DownloadAppIcon size={16} />
                Install App
              </button>
              <button
                type="button"
                className="pwa-close-btn"
                aria-label="Dismiss install prompt"
                onClick={onDismissBanner}
              >
                <CloseIcon size={17} />
              </button>
            </div>
          </div>
        </div>
      )}

      {showManualGuide && (
        <div className="modal-backdrop" onClick={onCloseGuide}>
          <div
            className="modal-panel"
            style={{ maxWidth: 430 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.9rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div className="brand-emblem" style={{ width: 40, height: 40 }}>
                  <span className="brand-emblem-sun" />
                  <WaterDropIcon size={21} />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 900 }}>
                  Install Vatican App
                </h2>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onCloseGuide}
              >
                <CloseIcon size={16} />
              </button>
            </div>

            {isIos ? (
              <div style={{ fontSize: '0.92rem', color: 'var(--v-navy-800)' }}>
                <p style={{ marginTop: 0 }}>
                  To install <strong>{companyName}</strong> on your iPhone or iPad home screen:
                </p>
                <ol style={{ paddingLeft: '1.25rem', lineHeight: 1.75 }}>
                  <li>
                    Tap the <strong>Share</strong> button at the bottom of Safari.
                  </li>
                  <li>
                    Scroll down and tap <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    Tap <strong>Add</strong> in the top-right corner.
                  </li>
                </ol>
              </div>
            ) : (
              <div style={{ fontSize: '0.92rem', color: 'var(--v-navy-800)' }}>
                <p style={{ marginTop: 0 }}>
                  To add <strong>{companyName}</strong> directly to your Home Screen:
                </p>
                <ol style={{ paddingLeft: '1.25rem', lineHeight: 1.75 }}>
                  <li>
                    Tap your browser menu icon (<strong>⋮</strong> in the top-right of Chrome).
                  </li>
                  <li>
                    Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                  </li>
                  <li>
                    Confirm <strong>Install</strong> — the Vatican icon will appear on your phone
                    like a native app!
                  </li>
                </ol>
                <p style={{ fontSize: '0.8rem', color: 'var(--v-text-soft)', marginBottom: 0 }}>
                  Note: Once live on your HTTPS cPanel domain, tapping “Install App” triggers the
                  1-click native install dialog automatically.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
