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
    <main className="min-h-screen bg-[#F9F6F0] px-4 py-6 sm:px-7 sm:py-9">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-4 rounded-2xl border border-[#f0e5df] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <Link className="font-display text-sm font-semibold text-[#a83216]" to="/">
              Rayyon
            </Link>
            <h1 className="mt-2 font-display text-3xl text-[#2b211c]">Menyu boshqaruvi</h1>
            <p className="mt-1 text-sm text-[#806f66]">
              Taomlar: {foods.length} · Mavjud: {foods.filter((food) => food.is_available).length}
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              className="rounded-lg bg-[#164c3c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#103b2f]"
              onClick={openCreateForm}
              type="button"
            >
              + Yangi taom qo‘shish
            </button>
            <button
              className="rounded-lg border border-[#e7d8d0] px-4 py-2.5 text-sm font-medium text-[#49372f] hover:bg-[#f9f6f0] disabled:opacity-60"
              disabled={loggingOut}
              onClick={handleLogout}
              type="button"
            >
              {loggingOut ? 'Chiqilmoqda...' : 'Chiqish'}
            </button>
          </div>
        </header>

        {error && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
            {error}
          </p>
        )}

        <section aria-label="Taomlar ro‘yxati" className="mt-5">
          {loading ? (
            <p className="rounded-xl border border-[#f0e5df] bg-white p-8 text-center text-sm text-[#806f66]" role="status">
              Taomlar yuklanmoqda...
            </p>
          ) : foods.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#d8c6bc] bg-white p-8 text-center">
              <p className="font-display text-xl text-[#2b211c]">Hozircha taomlar yo‘q</p>
              <p className="mt-2 text-sm text-[#806f66]">Birinchi taomni menyuga qo‘shing.</p>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {foods.map((food) => (
                <article
                  className="flex min-w-0 flex-col gap-4 rounded-xl border border-[#f0e5df] bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                  key={food.id}
                >
                  <img
                    alt={food.name}
                    className="h-28 w-full shrink-0 rounded-lg bg-[#f7eee9] object-cover sm:h-24 sm:w-32"
                    loading="lazy"
                    src={food.image_url || foodPlaceholder}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate font-display text-lg text-[#2b211c]">{food.name}</h2>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          food.is_available
                            ? 'bg-[#eaf0eb] text-[#164c3c]'
                            : 'bg-[#f7eee9] text-[#806f66]'
                        }`}
                      >
                        {food.is_available ? 'Mavjud' : 'Mavjud emas'}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm text-[#806f66]">
                      {food.category || 'Kategoriya belgilanmagan'}
                    </p>
                    <p className="mt-1 font-semibold text-[#a83216]">
                      {Number(food.price).toLocaleString('uz-UZ')} UZS
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        className="rounded-md border border-[#e7d8d0] px-3 py-1.5 text-xs font-medium text-[#49372f] hover:bg-[#f9f6f0] disabled:opacity-50"
                        disabled={busyFoodId === food.id}
                        onClick={() => openEditForm(food)}
                        type="button"
                      >
                        Tahrirlash
                      </button>
                      <button
                        className="rounded-md border border-[#d9e3dd] px-3 py-1.5 text-xs font-medium text-[#164c3c] hover:bg-[#f0f5f1] disabled:opacity-50"
                        disabled={busyFoodId === food.id}
                        onClick={() => handleToggleAvailability(food)}
                        type="button"
                      >
                        {food.is_available ? 'Mavjud emas qilish' : 'Mavjud qilish'}
                      </button>
                      <button
                        className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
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
