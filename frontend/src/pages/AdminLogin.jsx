import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo.jsx'
import { EyeIcon } from '../components/Icons.jsx'
import { restaurantInfo } from '../config/restaurant.js'
import { supabase } from '../supabaseClient.js'

function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = `Admin kirish | ${restaurantInfo.name}`
  }, [])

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
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-espresso px-4 py-10 text-cream">
      {/* Ambient luxury glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-emerald/25 blur-3xl"
      />

      <section className="animate-fade-in-up relative w-full max-w-md rounded-[30px] border border-gold/25 bg-espresso-soft/90 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-9">
        <div className="flex items-center justify-between">
          <Link className="inline-flex items-center gap-2.5" to="/">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-gold/10">
              <BrandLogo size="xs" tone="gold" />
            </span>
            <span className="font-display text-2xl font-semibold tracking-[0.04em] text-gold-light">
              {restaurantInfo.name}
            </span>
          </Link>
          <Link
            className="rounded-full border border-cream/15 px-3 py-1.5 text-[11px] font-medium text-cream/70 hover:border-gold/50 hover:text-gold-light"
            to="/"
          >
            ← Menyuga
          </Link>
        </div>

        <div className="mt-8">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-gold">
            Boshqaruv paneli
          </p>
          <h1 className="mt-1.5 font-display text-[36px] font-semibold leading-tight text-cream">
            Admin kirishi
          </h1>
          <p className="mt-2 text-[13.5px] leading-6 text-cream/65">
            Taomlarni qo‘shish, tahrirlash va rasmlarni boshqarish uchun hisobingizga kiring.
          </p>
        </div>

        <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.12em] text-cream/75"
              htmlFor="admin-email"
            >
              Email
            </label>
            <input
              autoComplete="username"
              className="w-full rounded-2xl border border-cream/15 bg-espresso px-4 py-3.5 text-[16px] text-cream outline-none placeholder:text-cream/35 focus:border-gold focus:ring-4 focus:ring-gold/15 sm:text-[14.5px]"
              id="admin-email"
              inputMode="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@rayyon.uz"
              required
              type="email"
              value={email}
            />
          </div>

          <div>
            <label
              className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.12em] text-cream/75"
              htmlFor="admin-password"
            >
              Parol
            </label>
            <div className="relative">
              <input
                autoComplete="current-password"
                className="w-full rounded-2xl border border-cream/15 bg-espresso px-4 py-3.5 pr-12 text-[16px] text-cream outline-none placeholder:text-cream/35 focus:border-gold focus:ring-4 focus:ring-gold/15 sm:text-[14.5px]"
                id="admin-password"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                required
                type={showPassword ? 'text' : 'password'}
                value={password}
              />
              <button
                aria-label={showPassword ? 'Parolni yashirish' : 'Parolni ko‘rsatish'}
                className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-xl text-cream/60 hover:bg-cream/10 hover:text-gold-light"
                onClick={() => setShowPassword((visible) => !visible)}
                type="button"
              >
                <EyeIcon className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {error && (
            <p
              className="rounded-2xl border border-error/35 bg-error/15 px-4 py-3 text-[13px] text-[#FFD1CC]"
              role="alert"
            >
              {error}
            </p>
          )}

          <button
            className="mt-2 w-full rounded-full bg-gold px-5 py-3.5 text-[14px] font-semibold text-espresso shadow-lg shadow-gold/15 hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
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
