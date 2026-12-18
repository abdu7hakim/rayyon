import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient.js'

function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (signInError) {
        throw signInError
      }

      navigate('/admin', { replace: true })
    } catch (signInError) {
      setError(
        typeof signInError?.message === 'string'
          ? signInError.message
          : 'Tizimga kirishda xatolik yuz berdi.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-cream px-4 py-10">
      <section className="w-full max-w-md rounded-3xl border border-border bg-surface/95 p-7 shadow-[0_18px_50px_rgba(74,58,43,0.09)] backdrop-blur-xl sm:p-10">
        <Link className="flex items-center gap-2 font-display text-sm font-bold text-bronze-dark" to="/">
          <img
            alt=""
            aria-hidden="true"
            className="h-9 w-9 rounded-xl object-cover ring-1 ring-border"
            src="/rayyon-logo.png"
          />
          Rayyon
        </Link>
        <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
          Boshqaruv paneli
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.035em] text-ink">Admin kirishi</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Menyuni boshqarish uchun hisobingizga kiring.
        </p>

        <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-ink" htmlFor="admin-email">
              Email
            </label>
            <input
              autoComplete="username"
              className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-4 focus:ring-bronze/10"
              id="admin-email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-ink" htmlFor="admin-password">
              Parol
            </label>
            <input
              autoComplete="current-password"
              className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-4 focus:ring-bronze/10"
              id="admin-password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </div>

          {error && (
            <p className="rounded-2xl border border-error/20 bg-error-soft px-4 py-3 text-sm text-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="w-full rounded-full bg-bronze px-4 py-3.5 text-sm font-semibold text-white shadow-sm shadow-bronze/15 hover:bg-bronze-dark disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? 'Kirilmoqda...' : 'Kirish'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default AdminLogin
