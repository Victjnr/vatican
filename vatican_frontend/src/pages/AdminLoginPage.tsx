import { useState, type FormEvent } from 'react'
import { LockIcon, WaterDropIcon } from '../components/Icons'
import { api, setStoredAdminToken } from '../lib/api'
import { Link, useRouter } from '../lib/router'
import type { AdminUser } from '../types/api'

interface AdminLoginPageProps {
  onLoginSuccess: (user: AdminUser) => void
}

export function AdminLoginPage({ onLoginSuccess }: AdminLoginPageProps) {
  const { navigate } = useRouter()
  const [email, setEmail] = useState('vaticanboreholes@gmail.com')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await api.login(email.trim(), password)
      setStoredAdminToken(res.token)
      onLoginSuccess(res.user)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the Laravel backend API. Make sure XAMPP MySQL & php artisan serve are running.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '1.5rem',
        background: 'linear-gradient(140deg, #041324 0%, #082f49 60%, #0284c7 100%)',
      }}
    >
      <div className="form-card" style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div
            className="brand-emblem"
            style={{ width: 54, height: 54, margin: '0 auto 0.85rem' }}
          >
            <span className="brand-emblem-sun" />
            <WaterDropIcon size={28} />
          </div>
          <h1 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 900 }}>
            Vatican Operations Portal
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--v-text-muted)', marginTop: '0.3rem' }}>
            Sign in to manage site consultations, quotations, services &amp; portfolio projects.
          </p>
        </div>

        {error && (
          <div
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              padding: '0.85rem 1rem',
              borderRadius: 11,
              fontSize: '0.86rem',
              fontWeight: 600,
              marginBottom: '1.15rem',
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="field">
            <label htmlFor="adm-email">Admin Email</label>
            <input
              id="adm-email"
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label htmlFor="adm-pass">Password</label>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--v-blue-600)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              id="adm-pass"
              type={showPassword ? 'text' : 'password'}
              className="input"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
            <LockIcon size={18} />
            {loading ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.85rem' }}>
          <Link to="/" style={{ color: 'var(--v-blue-700)', fontWeight: 700 }}>
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  )
}
