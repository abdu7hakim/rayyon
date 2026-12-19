import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AdminFoodForm from '../components/AdminFoodForm.jsx'
import BrandLogo from '../components/BrandLogo.jsx'
import {
  CheckCircleIcon,
  LogoutIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from '../components/Icons.jsx'
import foodPlaceholder from '../assets/food-placeholder.svg'
import { restaurantInfo } from '../config/restaurant.js'
import { supabase } from '../supabaseClient.js'
import { formatPrice } from '../utils/format.js'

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
  const [toast, setToast] = useState('')
  const [busyFoodId, setBusyFoodId] = useState(null)
  const [editingFood, setEditingFood] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('Barchasi')
  const [statusFilter, setStatusFilter] = useState('all')

  const showToast = useCallback((message) => {
    setToast(message)
  }, [])

  useEffect(() => {
    if (!toast) {
      return undefined
    }
    const timer = window.setTimeout(() => setToast(''), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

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
    document.title = `Admin panel | ${restaurantInfo.name}`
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

  const existingCategories = useMemo(
    () => [...new Set(foods.map((food) => food.category).filter(Boolean))],
    [foods],
  )

  const categories = useMemo(
    () => ['Barchasi', ...existingCategories],
    [existingCategories],
  )

  const availableCount = useMemo(
    () => foods.filter((food) => food.is_available).length,
    [foods],
  )
  const hiddenCount = foods.length - availableCount

  const visibleFoods = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase()
    return foods.filter((food) => {
      const matchesCategory =
        categoryFilter === 'Barchasi' || food.category === categoryFilter
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'available' && food.is_available) ||
        (statusFilter === 'hidden' && !food.is_available)
      const matchesQuery =
        !query ||
        food.name.toLocaleLowerCase().includes(query) ||
        (food.category && food.category.toLocaleLowerCase().includes(query))

      return matchesCategory && matchesStatus && matchesQuery
    })
  }, [foods, searchQuery, categoryFilter, statusFilter])

  async function handleToggleAvailability(food) {
    setBusyFoodId(food.id)
    setError('')

    try {
      const nextValue = !food.is_available
      const { error: updateError } = await supabase
        .from('foods')
        .update({ is_available: nextValue })
        .eq('id', food.id)

      if (updateError) {
        throw updateError
      }

      setFoods((currentFoods) =>
        currentFoods.map((currentFood) =>
          currentFood.id === food.id
            ? { ...currentFood, is_available: nextValue }
            : currentFood,
        ),
      )
      showToast(nextValue ? 'Taom menyuda ko‘rinadi' : 'Taom vaqtincha yashirildi')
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
      showToast('Taom o‘chirildi')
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

  async function handleSaved(message) {
    setIsFormOpen(false)
    setEditingFood(null)
    setError('')
    setLoading(true)
    await loadFoods()
    if (message) {
      showToast(message)
    }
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
    <div className="min-h-screen bg-cream text-ink pb-24 sm:pb-12">
      {/* Sticky Prestigious Admin Header */}
      <header className="sticky top-0 z-30 border-b border-gold/25 bg-espresso/95 text-cream backdrop-blur-xl shadow-[0_8px_28px_rgba(23,19,16,0.2)]">
        <div className="mx-auto flex h-[66px] max-w-6xl items-center justify-between gap-3 px-4 sm:h-[74px] sm:px-7">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/35 bg-gold/10" to="/">
              <BrandLogo size="xs" tone="gold" />
            </Link>
            <div className="min-w-0">
              <p className="truncate font-display text-[23px] font-semibold leading-none text-gold-light sm:text-[26px]">
                {restaurantInfo.name} Admin
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-cream/55">
                Menyu boshqaruvi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              className="hidden rounded-full border border-cream/20 px-4 py-2 text-[12px] font-medium text-cream/85 hover:border-gold hover:text-gold-light sm:inline-flex"
              to="/"
            >
              Menyuni ko‘rish
            </Link>
            <button
              className="hidden items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-[12.5px] font-semibold text-espresso hover:bg-gold-light sm:inline-flex"
              onClick={openCreateForm}
              type="button"
            >
              <PlusIcon className="h-4 w-4" />
              Yangi taom
            </button>
            <button
              aria-label="Chiqish"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-cream/20 px-3.5 text-[12px] font-medium text-cream/80 hover:border-error/60 hover:bg-error/20 hover:text-white disabled:opacity-60"
              disabled={loggingOut}
              onClick={handleLogout}
              type="button"
            >
              <LogoutIcon className="h-4 w-4" />
              <span className="hidden sm:inline">{loggingOut ? 'Chiqilmoqda...' : 'Chiqish'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-5 sm:px-7 sm:pt-8">
        {/* KPI Stats Strip */}
        <section aria-label="Menyu statistikasi" className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="rounded-2xl border border-border bg-surface p-4 shadow-[0_6px_20px_rgba(23,19,16,0.035)] sm:rounded-3xl sm:p-5">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
              Jami taomlar
            </p>
            <p className="mt-1.5 font-display text-3xl font-bold tabular-nums text-ink sm:text-4xl">
              {foods.length}
            </p>
          </div>

          <div className="rounded-2xl border border-success/20 bg-success-soft/65 p-4 sm:rounded-3xl sm:p-5">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-emerald">
              Mavjud
            </p>
            <p className="mt-1.5 font-display text-3xl font-bold tabular-nums text-emerald sm:text-4xl">
              {availableCount}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-sand/65 p-4 sm:rounded-3xl sm:p-5">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
              Yashirilgan
            </p>
            <p className="mt-1.5 font-display text-3xl font-bold tabular-nums text-bronze-dark sm:text-4xl">
              {hiddenCount}
            </p>
          </div>

          <div className="rounded-2xl border border-gold/25 bg-espresso p-4 text-cream sm:rounded-3xl sm:p-5">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold">
              Kategoriyalar
            </p>
            <p className="mt-1.5 font-display text-3xl font-bold tabular-nums text-gold-light sm:text-4xl">
              {existingCategories.length}
            </p>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="mt-5 space-y-3">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <label className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-[0_4px_16px_rgba(23,19,16,0.03)] focus-within:border-gold focus-within:ring-4 focus-within:ring-gold/12">
              <SearchIcon className="h-4.5 w-4.5 shrink-0 text-bronze-dark" />
              <span className="sr-only">Taom qidirish</span>
              <input
                className="w-full border-0 bg-transparent text-[16px] text-ink outline-none placeholder:text-muted/70 sm:text-[14px]"
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Taom yoki kategoriya qidiring..."
                type="search"
                value={searchQuery}
              />
            </label>

            <div className="grid grid-cols-3 gap-1 rounded-2xl border border-border bg-surface p-1">
              {[
                { key: 'all', label: 'Barchasi' },
                { key: 'available', label: 'Mavjud' },
                { key: 'hidden', label: 'Yashirin' },
              ].map((item) => {
                const active = statusFilter === item.key
                return (
                  <button
                    className={`rounded-xl px-3 py-2 text-[12px] font-semibold ${
                      active
                        ? 'bg-espresso text-gold-light'
                        : 'text-muted hover:text-ink'
                    }`}
                    key={item.key}
                    onClick={() => setStatusFilter(item.key)}
                    type="button"
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>

          {categories.length > 1 && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {categories.map((cat) => {
                const active = categoryFilter === cat
                return (
                  <button
                    className={`shrink-0 rounded-full border px-3.5 py-2 text-[12px] font-medium ${
                      active
                        ? 'border-gold bg-gold/15 text-bronze-dark font-semibold'
                        : 'border-border bg-surface text-muted hover:border-gold/50 hover:text-ink'
                    }`}
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    type="button"
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          )}
        </section>

        {error && (
          <p
            className="mt-4 rounded-2xl border border-error/25 bg-error-soft px-4 py-3 text-[13px] text-error"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* Food List */}
        <section aria-label="Taomlar ro‘yxati" className="mt-5">
          {loading ? (
            <div className="grid gap-3.5 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  className="flex gap-4 rounded-3xl border border-border bg-surface p-4"
                  key={index}
                >
                  <div className="h-24 w-28 shrink-0 animate-pulse rounded-2xl bg-sand-alt" />
                  <div className="flex-1 space-y-2.5 py-1">
                    <div className="h-5 w-2/3 animate-pulse rounded-lg bg-sand" />
                    <div className="h-4 w-1/3 animate-pulse rounded-lg bg-sand/75" />
                    <div className="h-8 w-full animate-pulse rounded-xl bg-sand/60" />
                  </div>
                </div>
              ))}
            </div>
          ) : foods.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gold/45 bg-surface p-10 text-center">
              <p className="font-display text-2xl font-semibold text-ink">
                Hozircha taomlar yo‘q
              </p>
              <p className="mt-2 text-sm text-muted">
                Birinchi taomni suratga olib yoki galereyadan tanlab qo‘shing.
              </p>
              <button
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-gold-light hover:bg-espresso-soft"
                onClick={openCreateForm}
                type="button"
              >
                <PlusIcon className="h-4 w-4" />
                Taom qo‘shish
              </button>
            </div>
          ) : visibleFoods.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
              <p className="font-display text-2xl font-semibold text-ink">
                Mos taom topilmadi
              </p>
              <button
                className="mt-4 rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink hover:bg-sand"
                onClick={() => {
                  setSearchQuery('')
                  setCategoryFilter('Barchasi')
                  setStatusFilter('all')
                }}
                type="button"
              >
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            <div className="grid gap-3.5 md:grid-cols-2">
              {visibleFoods.map((food) => {
                const isBusy = busyFoodId === food.id
                return (
                  <article
                    className={`flex min-w-0 flex-col overflow-hidden rounded-3xl border bg-surface shadow-[0_6px_22px_rgba(23,19,16,0.04)] transition hover:border-gold/50 hover:shadow-[0_12px_30px_rgba(23,19,16,0.08)] ${
                      food.is_available ? 'border-border' : 'border-border/70 opacity-85'
                    }`}
                    key={food.id}
                  >
                    <div className="flex gap-3.5 p-3.5 sm:gap-4 sm:p-4">
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-sand-alt sm:h-28 sm:w-32">
                        <img
                          alt={food.name}
                          className={`h-full w-full object-cover ${food.is_available ? '' : 'grayscale-[45%]'}`}
                          loading="lazy"
                          src={food.image_url || foodPlaceholder}
                        />
                      </div>

                      <div className="min-w-0 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="line-clamp-2 font-display text-[22px] font-semibold leading-tight text-ink">
                            {food.name}
                          </h2>
                          {/* Instant availability switch */}
                          <button
                            aria-checked={food.is_available}
                            aria-label={food.is_available ? 'Yashirish' : 'Mavjud qilish'}
                            className={`relative mt-0.5 h-6.5 w-11 shrink-0 rounded-full transition-colors disabled:opacity-50 ${
                              food.is_available ? 'bg-success' : 'bg-sand-alt'
                            }`}
                            disabled={isBusy}
                            onClick={() => handleToggleAvailability(food)}
                            role="switch"
                            title={food.is_available ? 'Mavjud (yashirish uchun bosing)' : 'Yashirilgan (ko‘rsatish uchun bosing)'}
                            type="button"
                          >
                            <span
                              className={`absolute left-0.5 top-0.5 h-5.5 w-5.5 rounded-full bg-white shadow transition-transform ${
                                food.is_available ? 'translate-x-4.5' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                              food.is_available
                                ? 'bg-success-soft text-success'
                                : 'bg-sand text-muted'
                            }`}
                          >
                            {food.is_available ? 'Mavjud' : 'Yashirin'}
                          </span>
                          <span className="truncate text-[12px] text-muted">
                            {food.category || 'Kategoriya yo‘q'}
                          </span>
                        </div>

                        <p className="mt-auto pt-2 text-[15px] font-bold tabular-nums text-bronze-dark">
                          {formatPrice(food.price)}{' '}
                          <span className="text-[11px] font-semibold uppercase text-muted">
                            so‘m
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Touch-friendly Action Bar */}
                    <div className="grid grid-cols-2 gap-2 border-t border-border/70 bg-sand/30 p-2.5 sm:px-4">
                      <button
                        className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-[12.5px] font-semibold text-ink hover:border-espresso hover:bg-espresso hover:text-gold-light disabled:opacity-50"
                        disabled={isBusy}
                        onClick={() => openEditForm(food)}
                        type="button"
                      >
                        <PencilIcon className="h-3.5 w-3.5" />
                        Tahrirlash
                      </button>
                      <button
                        className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-error/20 bg-surface px-3 py-2 text-[12.5px] font-semibold text-error hover:bg-error-soft disabled:opacity-50"
                        disabled={isBusy}
                        onClick={() => handleDelete(food)}
                        type="button"
                      >
                        <TrashIcon className="h-3.5 w-3.5" />
                        O‘chirish
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        {/* Mobile link to view public menu */}
        <div className="mt-7 text-center sm:hidden">
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-[12.5px] font-medium text-ink"
            to="/"
          >
            Mijozlar menyusini ko‘rish →
          </Link>
        </div>
      </main>

      {/* Mobile Floating Action Button (FAB) */}
      <button
        className="fixed bottom-5 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-3.5 text-[13.5px] font-semibold text-gold-light shadow-[0_14px_34px_rgba(23,19,16,0.35)] ring-1 ring-gold/40 hover:bg-espresso-soft active:scale-95 sm:hidden"
        onClick={openCreateForm}
        type="button"
      >
        <PlusIcon className="h-5 w-5 text-gold" />
        Yangi taom
      </button>

      {/* Toast Notification */}
      {toast && (
        <div
          className="animate-toast-in fixed bottom-20 left-1/2 z-50 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-espresso px-4.5 py-2.5 text-[13px] font-medium text-gold-light shadow-[0_14px_34px_rgba(0,0,0,0.35)] sm:bottom-7"
          role="status"
        >
          <CheckCircleIcon className="h-4 w-4 text-gold" />
          {toast}
        </div>
      )}

      {isFormOpen && (
        <AdminFoodForm
          existingCategories={existingCategories}
          food={editingFood}
          onClose={() => {
            setIsFormOpen(false)
            setEditingFood(null)
          }}
          onSaved={handleSaved}
        />
      )}
    </div>
  )
}

export default AdminDashboard
