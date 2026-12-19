import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import BrandLogo from './BrandLogo.jsx'
import { supabase } from '../supabaseClient.js'

function AdminGuard({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (isMounted) {
        setSession(nextSession)
        setError('')
        setLoading(false)
      }
    })

    async function checkSession() {
      try {
        const { data, error: sessionError } = await supabase.auth.getSession()
        if (sessionError) {
          throw sessionError
        }

        if (isMounted) {
          setSession(data.session)
        }
      } catch (sessionError) {
        if (isMounted) {
          setError(
            typeof sessionError?.message === 'string'
              ? sessionError.message
              : 'Sessiyani tekshirib bo‘lmadi.',
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    checkSession()
    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-espresso p-5 text-cream">
        <div className="flex flex-col items-center gap-4">
          <BrandLogo size="lg" tone="gold" className="animate-pulse" />
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-light/80">
            Tekshirilmoqda...
          </p>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center bg-cream p-5">
        <div className="max-w-md rounded-3xl border border-error/20 bg-surface p-7 text-center shadow-[0_12px_36px_rgba(23,19,16,0.08)]">
          <p className="text-sm text-error" role="alert">
            {error}
          </p>
          <Link
            className="mt-5 inline-block rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-gold-light hover:bg-espresso-soft"
            to="/admin/login"
          >
            Kirish sahifasiga qaytish
          </Link>
        </div>
      </main>
    )
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

export default AdminGuard
