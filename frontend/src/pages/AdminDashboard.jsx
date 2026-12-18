import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AdminFoodForm from '../components/AdminFoodForm.jsx'
import foodPlaceholder from '../assets/food-placeholder.svg'
import { supabase } from '../supabaseClient.js'

function getErrorMessage(error, fallback) {
  return typeof error?.message === 'string' ? error.message : fallback
}

async function fetchFoods() {
  const { data, error } = await supabase
    .from('foods')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data ?? []
}

function AdminDashboard() {
  const navigate = useNavigate()
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyFoodId, setBusyFoodId] = useState(null)
  const [editingFood, setEditingFood] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const loadFoods = useCallback(async () => {
    try {
      setFoods(await fetchFoods())
    } catch (loadError) {
      setError(getErrorMessage(loadError, 'Taomlarni yuklab bo‘lmadi.'))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    fetchFoods()
      .then((data) => {
        if (isMounted) {
          setFoods(data)
        }
      })
      .catch((loadError) => {
        if (isMounted) {
          setError(getErrorMessage(loadError, 'Taomlarni yuklab bo‘lmadi.'))
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  async function handleToggleAvailability(food) {
    setBusyFoodId(food.id)
    setError('')

    try {
      const { error: updateError } = await supabase
        .from('foods')
        .update({ is_available: !food.is_available })
        .eq('id', food.id)

      if (updateError) {
        throw updateError
      }

      setFoods((currentFoods) =>
        currentFoods.map((currentFood) =>
          currentFood.id === food.id
            ? { ...currentFood, is_available: !food.is_available }
            : currentFood,
        ),
      )
    } catch (updateError) {
      setError(getErrorMessage(updateError, 'Mavjudlik holatini o‘zgartirib bo‘lmadi.'))
    } finally {
      setBusyFoodId(null)
    }
  }

  async function handleDelete(food) {
    const confirmed = window.confirm(`“${food.name}” taomini o‘chirmoqchimisiz?`)
    if (!confirmed) {
      return
    }

    setBusyFoodId(food.id)
    setError('')

    try {
      const { error: deleteError } = await supabase
        .from('foods')
        .delete()
        .eq('id', food.id)

      if (deleteError) {
        throw deleteError
      }

      setFoods((currentFoods) => currentFoods.filter((item) => item.id !== food.id))
    } catch (deleteError) {
      setError(getErrorMessage(deleteError, 'Taomni o‘chirib bo‘lmadi.'))
    } finally {
      setBusyFoodId(null)
    }
  }

  async function handleLogout() {
    setLoggingOut(true)
    setError('')

    try {
      const { error: signOutError } = await supabase.auth.signOut()
      if (signOutError) {
        throw signOutError
      }

      navigate('/admin/login', { replace: true })
    } catch (signOutError) {
      setError(getErrorMessage(signOutError, 'Tizimdan chiqishda xatolik yuz berdi.'))
    } finally {
      setLoggingOut(false)
    }
  }

  async function handleSaved() {
    setIsFormOpen(false)
    setEditingFood(null)
    setError('')
    setLoading(true)
    await loadFoods()
  }

  function openCreateForm() {
    setEditingFood(null)
    setIsFormOpen(true)
  }

  function openEditForm(food) {
    setEditingFood(food)
    setIsFormOpen(true)
  }

  return (
    <main className="min-h-screen bg-cream px-4 py-6 sm:px-7 sm:py-9">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-4 rounded-3xl border border-border bg-surface/95 p-6 shadow-[0_10px_32px_rgba(74,58,43,0.055)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <Link className="flex items-center gap-2 font-display text-sm font-bold text-bronze-dark" to="/">
              <img
                alt=""
                aria-hidden="true"
                className="h-9 w-9 rounded-xl object-cover ring-1 ring-border"
                src="/rayyon-logo.png"
              />
              Rayyon
            </Link>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.035em] text-ink">Menyu boshqaruvi</h1>
            <p className="mt-2 text-sm text-muted">
              Taomlar: {foods.length} · Mavjud: {foods.filter((food) => food.is_available).length}
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              className="rounded-full bg-bronze px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-bronze/15 hover:bg-bronze-dark"
              onClick={openCreateForm}
              type="button"
            >
              + Yangi taom qo‘shish
            </button>
            <button
              className="rounded-full border border-border px-5 py-3 text-sm font-medium text-ink hover:bg-sand disabled:opacity-60"
              disabled={loggingOut}
              onClick={handleLogout}
              type="button"
            >
              {loggingOut ? 'Chiqilmoqda...' : 'Chiqish'}
            </button>
          </div>
        </header>

        {error && (
          <p className="mt-4 rounded-2xl border border-error/20 bg-error-soft px-4 py-3 text-sm text-error" role="alert">
            {error}
          </p>
        )}

        <section aria-label="Taomlar ro‘yxati" className="mt-5">
          {loading ? (
            <p className="rounded-3xl border border-border bg-surface p-8 text-center text-sm text-muted" role="status">
              Taomlar yuklanmoqda...
            </p>
          ) : foods.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-surface p-9 text-center">
              <p className="font-display text-xl font-semibold text-ink">Hozircha taomlar yo‘q</p>
              <p className="mt-2 text-sm text-muted">Birinchi taomni menyuga qo‘shing.</p>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {foods.map((food) => (
                <article
                  className="flex min-w-0 flex-col gap-4 rounded-3xl border border-border bg-surface p-4 shadow-[0_8px_24px_rgba(74,58,43,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(74,58,43,0.07)] sm:flex-row sm:items-center"
                  key={food.id}
                >
                  <img
                    alt={food.name}
                    className="h-28 w-full shrink-0 rounded-2xl bg-sand-alt object-cover sm:h-24 sm:w-32"
                    loading="lazy"
                    src={food.image_url || foodPlaceholder}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate font-display text-lg font-semibold text-ink">{food.name}</h2>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          food.is_available
                            ? 'bg-success-soft text-success'
                            : 'bg-sand text-muted'
                        }`}
                      >
                        {food.is_available ? 'Mavjud' : 'Mavjud emas'}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm text-muted">
                      {food.category || 'Kategoriya belgilanmagan'}
                    </p>
                    <p className="mt-1 font-bold tabular-nums text-bronze-dark">
                      {Number(food.price).toLocaleString('uz-UZ')} UZS
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        className="rounded-full border border-border px-3.5 py-2 text-xs font-medium text-ink hover:bg-sand disabled:opacity-50"
                        disabled={busyFoodId === food.id}
                        onClick={() => openEditForm(food)}
                        type="button"
                      >
                        Tahrirlash
                      </button>
                      <button
                        className="rounded-full border border-success/20 px-3.5 py-2 text-xs font-medium text-success hover:bg-success-soft disabled:opacity-50"
                        disabled={busyFoodId === food.id}
                        onClick={() => handleToggleAvailability(food)}
                        type="button"
                      >
                        {food.is_available ? 'Mavjud emas qilish' : 'Mavjud qilish'}
                      </button>
                      <button
                        className="rounded-full border border-error/20 px-3.5 py-2 text-xs font-medium text-error hover:bg-error-soft disabled:opacity-50"
                        disabled={busyFoodId === food.id}
                        onClick={() => handleDelete(food)}
                        type="button"
                      >
                        O‘chirish
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {isFormOpen && (
        <AdminFoodForm
          food={editingFood}
          onClose={() => {
            setIsFormOpen(false)
            setEditingFood(null)
          }}
          onSaved={handleSaved}
        />
      )}
    </main>
  )
}

export default AdminDashboard
