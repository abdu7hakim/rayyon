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
    <main className="grid min-h-screen place-items-center bg-[#F9F6F0] px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-[#f0e5df] bg-white p-6 shadow-[0_8px_28px_rgba(80,48,32,0.08)] sm:p-9">
        <Link className="font-display text-sm font-semibold text-[#a83216]" to="/">
          Rayyon
        </Link>
        <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#806f66]">
          Boshqaruv paneli
        </p>
        <h1 className="mt-2 font-display text-3xl text-[#2b211c]">Admin kirishi</h1>
        <p className="mt-2 text-sm leading-6 text-[#76665e]">
          Menyuni boshqarish uchun hisobingizga kiring.
        </p>

        <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#49372f]" htmlFor="admin-email">
              Email
            </label>
            <input
              autoComplete="username"
              className="w-full rounded-lg border border-[#e7d8d0] px-3.5 py-3 text-sm outline-none transition focus:border-[#a83216] focus:ring-2 focus:ring-[#a83216]/15"
              id="admin-email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#49372f]" htmlFor="admin-password">
              Parol
            </label>
            <input
              autoComplete="current-password"
              className="w-full rounded-lg border border-[#e7d8d0] px-3.5 py-3 text-sm outline-none transition focus:border-[#a83216] focus:ring-2 focus:ring-[#a83216]/15"
              id="admin-password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700" role="alert">
              {error}
            </p>
          )}

          <button
            className="w-full rounded-lg bg-[#a83216] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#8e2a14] disabled:cursor-not-allowed disabled:opacity-60"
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
