import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo.jsx'
import FoodCard from '../components/FoodCard.jsx'
import FoodModal from '../components/FoodModal.jsx'
import {
  ArrowUpRightIcon,
  ClockIcon,
  FlameIcon,
  MapPinIcon,
  PhoneIcon,
  SearchIcon,
  ShieldCheckIcon,
  SlidersIcon,
  SparkleIcon,
} from '../components/Icons.jsx'
import { restaurantInfo } from '../config/restaurant.js'
import { isSupabaseConfigured, supabase } from '../supabaseClient.js'

const defaultCategories = ['Milliy taomlar', 'Fast Food', 'Ichimliklar', 'Salatlar']

const sortOptions = [
  { value: 'newest', label: 'Yangi qo‘shilgan' },
  { value: 'price-asc', label: 'Narx: arzondan' },
  { value: 'price-desc', label: 'Narx: qimmatdan' },
  { value: 'name-asc', label: 'Alifbo bo‘yicha' },
]

function MenuSkeletonGrid() {
  return (
    <div aria-hidden="true" className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          className="overflow-hidden rounded-2xl border border-border/70 bg-surface sm:rounded-3xl"
          key={index}
        >
          <div className="aspect-[4/3] animate-pulse bg-sand-alt" />
          <div className="space-y-2.5 p-4">
            <div className="h-5 w-3/4 animate-pulse rounded-lg bg-sand" />
            <div className="h-3.5 w-full animate-pulse rounded-lg bg-sand/75" />
            <div className="flex items-center justify-between pt-2">
              <div className="h-4 w-24 animate-pulse rounded-lg bg-sand" />
              <div className="h-8 w-8 animate-pulse rounded-full bg-sand" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function Menu() {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Barchasi')
  const [sortBy, setSortBy] = useState('newest')
  const [isSortOpen, setIsSortOpen] = useState(false)
  const [selectedDish, setSelectedDish] = useState(null)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return undefined
    }

    let isMounted = true
    const timeoutId = window.setTimeout(() => {
      if (isMounted) {
        setError('Menyuni yuklash muddati tugadi. Internet aloqasini tekshirib qayta urinib ko‘ring.')
        setLoading(false)
      }
    }, 6000)

    async function loadFoods() {
      try {
        const { data, error: queryError } = await supabase
          .from('foods')
          .select('*')
          .eq('is_available', true)
          .order('created_at', { ascending: false })

        window.clearTimeout(timeoutId)

        if (queryError) {
          throw queryError
        }

        if (isMounted) {
          setFoods(data ?? [])
          setError('')
        }
      } catch (loadError) {
        window.clearTimeout(timeoutId)
        if (isMounted) {
          setFoods([])
          setError(
            typeof loadError?.message === 'string'
              ? loadError.message
              : 'Menyuni yuklashda noma’lum xatolik yuz berdi.',
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadFoods()
    return () => {
      isMounted = false
      window.clearTimeout(timeoutId)
    }
  }, [])

  useEffect(() => {
    document.title =
      activeCategory === 'Barchasi'
        ? `${restaurantInfo.name} | Online Menyu`
        : `${activeCategory} | ${restaurantInfo.name}`
  }, [activeCategory])

  const categories = useMemo(
    () => [
      ...new Set([
        'Barchasi',
        ...defaultCategories,
        ...foods.map((food) => food.category).filter(Boolean),
      ]),
    ],
    [foods],
  )

  const categoryCounts = useMemo(() => {
    const counts = { Barchasi: foods.length }
    for (const food of foods) {
      if (food.category) {
        counts[food.category] = (counts[food.category] || 0) + 1
      }
    }
    return counts
  }, [foods])

  const visibleFoods = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase()
    const filtered = foods.filter((food) => {
      const matchesCategory =
        activeCategory === 'Barchasi' || food.category === activeCategory
      const matchesQuery =
        !normalizedQuery ||
        food.name.toLocaleLowerCase().includes(normalizedQuery) ||
        (food.description && food.description.toLocaleLowerCase().includes(normalizedQuery))

      return matchesCategory && matchesQuery
    })

    const sorted = [...filtered]
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => Number(a.price) - Number(b.price))
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => Number(b.price) - Number(a.price))
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'uz'))
    }
    return sorted
  }, [foods, activeCategory, searchQuery, sortBy])

  const currentSortLabel = sortOptions.find((option) => option.value === sortBy)?.label
  const displayError = isSupabaseConfigured
    ? error
    : 'Supabase sozlanmagan. VITE_SUPABASE_URL va VITE_SUPABASE_ANON_KEY qiymatlarini tekshiring.'

  return (
    <div id="menu">
      {/* Prestigious Obsidian-Espresso Hero Showcase */}
      <section className="animate-fade-in-up relative overflow-hidden rounded-[26px] border border-gold/25 bg-espresso text-cream shadow-[0_24px_64px_rgba(23,19,16,0.2)] sm:rounded-[34px]">
        {/* Ambient golden aura glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-1/4 h-80 w-80 rounded-full bg-emerald/30 blur-3xl"
        />
        {/* Subtle inset hairline frame on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 hidden rounded-[26px] border border-gold/15 sm:block"
        />

        <div className="relative grid gap-7 p-6 sm:p-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-12 lg:p-14">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              <SparkleIcon className="h-3.5 w-3.5 text-gold" />
              O‘zgacha atmosfera · Halol oshxona
            </div>

            <h1 className="mt-5 font-display text-[46px] font-semibold leading-[0.98] tracking-[-0.015em] text-cream sm:text-[62px] lg:text-[74px]">
              Rayyon{' '}
              <span className="block italic font-medium text-gold-light">
                san’at va lazzati
              </span>
            </h1>

            <p className="mt-5 max-w-[540px] text-[13.5px] leading-7 text-cream/72 sm:text-[15px]">
              O‘zbek oshpazlik an’analari va zamonaviy gastronomiya uyg‘unligi.
              Nafis muhitda chinakam ta’m va mehmondo‘stlikdan bahramand bo‘ling.
            </p>

            {/* Quick prestigious highlights */}
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-gold/15 pt-5 text-[12px] text-cream/80">
              <span className="inline-flex items-center gap-2">
                <FlameIcon className="h-4 w-4 text-gold" />
                Tirik olov va tandir
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheckIcon className="h-4 w-4 text-gold" />
                100% Halol va yangi
              </span>
              <span className="inline-flex items-center gap-2">
                <SparkleIcon className="h-4 w-4 text-gold" />
                Mualliflik retseptlari
              </span>
            </div>

            {/* Compact Restaurant Info Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/6 px-3.5 py-2 text-[11.5px] text-cream/85 hover:border-gold/50 hover:text-gold-light"
                href="#contact"
              >
                <MapPinIcon className="h-3.5 w-3.5 text-gold" />
                <span className="max-w-[230px] truncate">{restaurantInfo.address}</span>
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/6 px-3.5 py-2 text-[11.5px] text-cream/85">
                <ClockIcon className="h-3.5 w-3.5 text-gold" />
                {restaurantInfo.workingHours}
              </span>
            </div>
          </div>

          {/* Right Atmospheric Visual */}
          <div className="relative min-h-[250px] overflow-hidden rounded-[22px] border border-gold/25 bg-espresso-soft shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:min-h-[340px] lg:min-h-[410px]">
            <img
              alt="Rayyon restoranining nafis dasturxoni va taomlari"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=90"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/15 to-transparent"
            />
            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-espresso/75 px-4 py-3 backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-5 sm:px-5 sm:py-3.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Rayyon Atmosferasi
                </p>
                <p className="mt-0.5 font-display text-[20px] font-semibold leading-tight text-cream sm:text-[22px]">
                  Har bir taom alohida ehtirom bilan
                </p>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/35 bg-gold/10">
                <BrandLogo size="xs" tone="gold" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Search, Sort & Category Navigation */}
      <section aria-label="Menyu taomlarini izlash va saralash" className="mt-6 sm:mt-8">
        <div className="flex gap-2.5 sm:gap-3">
          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-muted shadow-[0_6px_22px_rgba(23,19,16,0.04)] focus-within:border-gold focus-within:ring-4 focus-within:ring-gold/12">
            <SearchIcon className="h-4.5 w-4.5 shrink-0 text-bronze-dark" />
            <span className="sr-only">Taomlarni qidirish</span>
            <input
              className="w-full border-0 bg-transparent text-[13.5px] text-ink outline-none placeholder:text-muted/75"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Taom nomi yoki tarkibini qidiring..."
              type="search"
              value={searchQuery}
            />
          </label>

          {/* Working Sort Dropdown */}
          <div className="relative shrink-0">
            <button
              aria-expanded={isSortOpen}
              aria-haspopup="listbox"
              className={`inline-flex h-full items-center gap-2 rounded-2xl border px-3.5 text-[12px] font-medium shadow-[0_6px_22px_rgba(23,19,16,0.04)] sm:px-4.5 ${
                isSortOpen || sortBy !== 'newest'
                  ? 'border-gold bg-espresso text-gold-light'
                  : 'border-border bg-surface text-ink hover:border-gold/60'
              }`}
              onClick={() => setIsSortOpen((open) => !open)}
              type="button"
            >
              <SlidersIcon className="h-4 w-4" />
              <span className="hidden sm:inline">{currentSortLabel}</span>
              <span className="sm:hidden">Saralash</span>
            </button>

            {isSortOpen && (
              <>
                <div
                  aria-hidden="true"
                  className="fixed inset-0 z-20"
                  onClick={() => setIsSortOpen(false)}
                />
                <ul
                  aria-label="Saralash tartibi"
                  className="animate-modal-in absolute right-0 z-30 mt-2 w-52 overflow-hidden rounded-2xl border border-gold/25 bg-surface p-1.5 shadow-[0_18px_45px_rgba(23,19,16,0.16)]"
                  role="listbox"
                >
                  {sortOptions.map((option) => {
                    const active = option.value === sortBy
                    return (
                      <li key={option.value} role="option" aria-selected={active}>
                        <button
                          className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[12.5px] font-medium ${
                            active
                              ? 'bg-espresso text-gold-light'
                              : 'text-ink hover:bg-sand'
                          }`}
                          onClick={() => {
                            setSortBy(option.value)
                            setIsSortOpen(false)
                          }}
                          type="button"
                        >
                          {option.label}
                          {active && <span className="h-1.5 w-1.5 rounded-full bg-gold" />}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="no-scrollbar mt-3.5 flex gap-2 overflow-x-auto pb-1.5">
          {categories.map((category) => {
            const isActive = category === activeCategory
            const count = categoryCounts[category]

            return (
              <button
                aria-pressed={isActive}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[12px] font-medium transition ${
                  isActive
                    ? 'border-espresso bg-espresso text-gold-light shadow-[0_8px_20px_rgba(23,19,16,0.18)]'
                    : 'border-border bg-surface/85 text-ink hover:border-gold/60 hover:bg-sand'
                }`}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                <span>{category}</span>
                {typeof count === 'number' && count > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums leading-none ${
                      isActive
                        ? 'bg-gold/20 text-gold-light'
                        : 'bg-sand text-muted'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </section>

      {/* Menu Dishes Section */}
      <section aria-labelledby="menu-heading" className="mt-8 sm:mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border/90 pb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-bronze-dark">
              {activeCategory === 'Barchasi' ? 'To‘liq kolleksiya' : 'Tanlangan bo‘lim'}
            </p>
            <h2
              className="mt-1 scroll-mt-[90px] font-display text-[32px] font-semibold leading-none tracking-[-0.015em] text-ink sm:scroll-mt-[100px] sm:text-[40px]"
              id="menu-heading"
            >
              {activeCategory === 'Barchasi' ? 'Tavsiya etilgan taomlar' : activeCategory}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-gold/35 bg-sand/70 px-3.5 py-1.5 text-[11px] font-semibold tabular-nums text-bronze-dark">
              {visibleFoods.length} ta taom
            </span>
          </div>
        </div>

        {loading ? (
          <MenuSkeletonGrid />
        ) : visibleFoods.length > 0 ? (
          <>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {visibleFoods.map((food) => (
                <FoodCard key={food.id} food={food} onView={setSelectedDish} />
              ))}
            </div>
          </>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-gold/40 bg-surface/80 p-10 text-center">
            <p className="font-display text-2xl font-semibold text-ink">
              {displayError
                ? 'Taomlarni yuklab bo‘lmadi'
                : foods.length === 0
                  ? 'Hozircha taomlar mavjud emas'
                  : 'Hech narsa topilmadi'}
            </p>
            <p className="mt-2 text-sm text-muted">
              {displayError ||
                (foods.length === 0
                  ? 'Hozircha Supabase’da ko‘rsatiladigan taomlar yo‘q.'
                  : 'Qidiruv so‘zini o‘zgartiring yoki barcha bo‘limlarni ko‘ring.')}
            </p>
            {(searchQuery || activeCategory !== 'Barchasi') && (
              <button
                className="mt-5 rounded-full bg-espresso px-5 py-2.5 text-xs font-semibold text-gold-light hover:bg-espresso-soft"
                onClick={() => {
                  setSearchQuery('')
                  setActiveCategory('Barchasi')
                }}
                type="button"
              >
                Barcha taomlarni ko‘rsatish
              </button>
            )}
          </div>
        )}
      </section>

      {/* Visit & Contact Info Showcase (No ordering / no waiter call) */}
      <section
        aria-label="Restoran manzili va aloqa"
        className="mt-12 overflow-hidden rounded-[26px] border border-gold/25 bg-gradient-to-br from-sand/90 via-surface to-sand/70 shadow-[0_14px_40px_rgba(23,19,16,0.06)] sm:mt-14 sm:rounded-[32px]"
      >
        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-10 lg:p-10">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-bronze-dark">
              Sizni kutamiz
            </p>
            <h2 className="mt-2 font-display text-[30px] font-semibold leading-tight text-ink sm:text-[38px]">
              O‘zgacha muhitni o‘zingiz his eting
            </h2>
            <p className="mt-3 max-w-xl text-[13.5px] leading-6 text-muted">
              Oilaviy kechki ovqat, yaqinlar davrasi yoki muhim uchrashuvlar uchun{' '}
              {restaurantInfo.name} eshiklari sizga doimo ochiq. Menyu bilan tanishib,
              tashrif buyuring.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-3 text-[12.5px] font-semibold text-gold-light shadow-md shadow-espresso/15 hover:bg-espresso-soft"
                href={restaurantInfo.phoneHref}
              >
                <PhoneIcon className="h-4 w-4 text-gold" />
                {restaurantInfo.phoneDisplay}
              </a>
              <a
                className="inline-flex items-center gap-1.5 rounded-full border border-bronze/40 bg-surface px-5 py-3 text-[12.5px] font-semibold text-bronze-dark hover:border-espresso hover:bg-espresso hover:text-gold-light"
                href={restaurantInfo.mapUrl}
                rel="noreferrer"
                target="_blank"
              >
                <MapPinIcon className="h-4 w-4" />
                Xaritada ko‘rish
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
              <Link
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-transparent px-5 py-3 text-[12.5px] font-medium text-ink hover:border-gold hover:text-bronze-dark"
                to="/about"
              >
                Biz haqimizda
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="flex items-start gap-3.5 rounded-2xl border border-border/80 bg-surface/90 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-espresso text-gold-light">
                <MapPinIcon className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Manzilimiz
                </p>
                <p className="mt-1 text-[13.5px] font-semibold text-ink">
                  {restaurantInfo.address}
                </p>
                <p className="mt-0.5 text-[12px] text-muted">{restaurantInfo.landmark}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-border/80 bg-surface/90 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-espresso text-gold-light">
                <ClockIcon className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Ish vaqti
                </p>
                <p className="mt-1 text-[13.5px] font-semibold text-ink">
                  {restaurantInfo.workingHours}
                </p>
                <p className="mt-0.5 text-[12px] text-muted">
                  {restaurantInfo.workingDaysNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FoodModal
        food={selectedDish}
        isOpen={Boolean(selectedDish)}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  )
}

export default Menu
