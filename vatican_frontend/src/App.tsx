import { useCallback, useEffect, useState } from 'react'
import { PublicLayout } from './components/PublicLayout'
import { FALLBACK_BOOTSTRAP } from './data/fallbackBootstrap'
import { api, getStoredAdminToken, setStoredAdminToken } from './lib/api'
import { RouterProvider, useRouter } from './lib/router'
import { AdminDashboardPage } from './pages/AdminDashboardPage'
import { AdminLoginPage } from './pages/AdminLoginPage'
import { ContactPage } from './pages/ContactPage'
import { EstimatorPage } from './pages/EstimatorPage'
import { HomePage } from './pages/HomePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { QuotePage } from './pages/QuotePage'
import { ServicesPage } from './pages/ServicesPage'
import { TrackQuotePage } from './pages/TrackQuotePage'
import type { AdminUser, BootstrapPayload } from './types/api'

function AppRoutes() {
  const { pathname, navigate } = useRouter()
  const [bootstrap, setBootstrap] = useState<BootstrapPayload>(FALLBACK_BOOTSTRAP)
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null)
  const [checkingAuth, setCheckingAuth] = useState<boolean>(() => Boolean(getStoredAdminToken()))

  const refreshBootstrap = useCallback(async () => {
    try {
      const live = await api.getBootstrap()
      setBootstrap(live)
    } catch {
      // Gracefully retain FALLBACK_BOOTSTRAP when previewing frontend standalone
    }
  }, [])

  useEffect(() => {
    void refreshBootstrap()
  }, [refreshBootstrap])

  useEffect(() => {
    const token = getStoredAdminToken()
    if (!token) {
      setCheckingAuth(false)
      return
    }
    api
      .me()
      .then((res) => setAdminUser(res.user))
      .catch(() => {
        setStoredAdminToken(null)
        setAdminUser(null)
      })
      .finally(() => setCheckingAuth(false))
  }, [])

  // Admin routes
  if (pathname === '/admin/login') {
    return <AdminLoginPage onLoginSuccess={(user) => setAdminUser(user)} />
  }

  if (pathname.startsWith('/admin')) {
    if (checkingAuth) {
      return (
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', fontWeight: 700 }}>
          Verifying Admin Session...
        </div>
      )
    }
    if (!adminUser) {
      return <AdminLoginPage onLoginSuccess={(user) => setAdminUser(user)} />
    }
    return (
      <AdminDashboardPage
        user={adminUser}
        provinces={bootstrap.provinces}
        onLogout={() => {
          setAdminUser(null)
          navigate('/admin/login', { replace: true })
        }}
        onPublicContentChanged={() => void refreshBootstrap()}
      />
    )
  }

  // Public Website Routes
  let pageContent = <HomePage data={bootstrap} />
  if (pathname === '/services') {
    pageContent = <ServicesPage data={bootstrap} />
  } else if (pathname === '/estimator') {
    pageContent = <EstimatorPage data={bootstrap} />
  } else if (pathname === '/projects') {
    pageContent = <ProjectsPage data={bootstrap} />
  } else if (pathname === '/quote') {
    pageContent = <QuotePage data={bootstrap} />
  } else if (pathname === '/track') {
    pageContent = <TrackQuotePage data={bootstrap} />
  } else if (pathname === '/contact') {
    pageContent = <ContactPage data={bootstrap} />
  }

  return <PublicLayout settings={bootstrap.settings}>{pageContent}</PublicLayout>
}

export default function App() {
  return (
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  )
}
