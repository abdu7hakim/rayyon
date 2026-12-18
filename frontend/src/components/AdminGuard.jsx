import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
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
      <main className="grid min-h-screen place-items-center bg-cream p-5 text-sm text-muted">
        Tekshirilmoqda...
      </main>
    )
  }

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center bg-cream p-5">
        <div className="max-w-md rounded-3xl border border-error/20 bg-surface p-7 text-center shadow-[0_12px_36px_rgba(74,58,43,0.07)]">
          <p className="text-sm text-error" role="alert">{error}</p>
          <Link className="mt-5 inline-block rounded-full bg-bronze px-5 py-3 text-sm font-semibold text-white hover:bg-bronze-dark" to="/admin/login">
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
