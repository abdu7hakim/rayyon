import { useEffect, useState } from 'react'
import FoodCard from '../components/FoodCard.jsx'
import FoodModal from '../components/FoodModal.jsx'
import { supabase } from '../supabaseClient.js'

const defaultCategories = ['Milliy taomlar', 'Fast Food', 'Ichimliklar', 'Salatlar']

function SearchIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path strokeLinecap="round" d="m16 16 4.5 4.5" />
    </svg>
  )
}

function FilterIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h10m4 0h2M4 17h2m4 0h10M14 5v4M8 15v4" />
    </svg>
  )
}

function FireIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a7 7 0 0 0 7-7c0-3.5-2-5.5-4-7-.2 2-1 3-2 3-1-3-2.5-5-5-7 0 4-3 6.5-3 11a7 7 0 0 0 7 7Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a3 3 0 0 0 3-3c0-1.5-.8-2.5-2-3.5-.1 1-.5 1.5-1 1.5s-1-1-1.5-2c-.5 1.5-1.5 2-1.5 4a3 3 0 0 0 3 3Z" />
    </svg>
  )
}

function Menu() {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Barchasi')
  const [selectedDish, setSelectedDish] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadFoods() {
      try {
        const { data, error: queryError } = await supabase
          .from('foods')
          .select('*')
          .eq('is_available', true)
          .order('created_at', { ascending: false })

        if (queryError) {
          throw queryError
        }

        if (isMounted) {
          setFoods(data ?? [])
          setError('')
        }
      } catch (loadError) {
        if (isMounted) {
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
    }
  }, [])

  useEffect(() => {
    document.title =
      activeCategory === 'Barchasi'
        ? 'Rayyon | Menyu'
        : `${activeCategory} | Rayyon`
  }, [activeCategory])

  const categories = [
    ...new Set([
      'Barchasi',
      ...defaultCategories,
      ...foods.map((food) => food.category).filter(Boolean),
    ]),
  ]
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase()
  const visibleFoods = foods.filter((food) => {
    const matchesCategory =
      activeCategory === 'Barchasi' || food.category === activeCategory
    const matchesName = food.name.toLocaleLowerCase().includes(normalizedQuery)

    return matchesCategory && matchesName
  })

  return (
    <div id="menu">
      <section className="grid gap-8 overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-[0_12px_40px_rgba(74,58,43,0.055)] sm:grid-cols-[1.12fr_0.88fr] sm:items-center sm:p-8 lg:gap-14 lg:p-10">
        <div className="py-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-sand px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Gastronomik tajriba · Ochiq oshxona
          </span>
          <h1 className="mt-5 font-display text-[38px] leading-[1.08] tracking-[-0.045em] text-ink sm:text-[48px] lg:text-[56px]">
            Rayyon <span className="text-bronze-dark">lazzatlari</span>
          </h1>
          <p className="mt-4 max-w-[580px] text-[13px] leading-6 text-muted sm:text-[14px]">
            O&apos;zbek oshpazlik merosi va zamonaviy gastronomiya uyg&apos;unligi.
            Asriy retseptlar asosida saralangan pokiza ta&apos;mlar to&apos;plami.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-border pt-5 text-[11px] text-ink/80">
            <span className="inline-flex items-center gap-2"><FireIcon /> Tirik olov va tandir</span>
            <span className="inline-flex items-center gap-2"><span className="text-bronze-dark">◈</span> Organik mahsulotlar</span>
            <span className="inline-flex items-center gap-2"><span className="text-bronze-dark">✿</span> Oshpaz tanlovi</span>
          </div>
        </div>
        <div className="relative min-h-[240px] overflow-hidden rounded-2xl bg-sand-alt sm:min-h-[300px]">
          <img
            alt="Dasturxonda tortilgan milliy taomlar"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/5" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/60 bg-surface/90 px-4 py-3 shadow-[0_10px_30px_rgba(43,37,32,0.12)] backdrop-blur-xl">
            <div>
              <h2 className="font-display text-[15px] font-semibold text-ink">Rayyon dasturxoni</h2>
              <p className="mt-1 text-[10px] text-muted">Har bir taom alohida e&apos;tibor bilan</p>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sand text-bronze-dark" aria-hidden="true">✣</span>
          </div>
        </div>
      </section>

      <section aria-label="Menyu taomlarini izlash va saralash" className="mt-5">
        <div className="flex gap-3">
          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-muted shadow-[0_5px_18px_rgba(74,58,43,0.035)] focus-within:border-bronze focus-within:ring-4 focus-within:ring-bronze/10">
            <SearchIcon />
            <span className="sr-only">Taomlarni qidirish</span>
            <input
              className="w-full border-0 bg-transparent text-[12px] text-ink outline-none placeholder:text-muted/80"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Taomlarni qidirish..."
              type="search"
              value={searchQuery}
            />
          </label>
          <button
            aria-label="Filtr"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-border bg-surface px-4 text-[11px] text-ink shadow-[0_5px_18px_rgba(74,58,43,0.035)] hover:border-bronze hover:bg-sand"
            type="button"
          >
            <FilterIcon />
            Filtr
          </button>
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {categories.map((category) => {
            const isActive = category === activeCategory

            return (
              <button
                aria-pressed={isActive}
                className={`shrink-0 rounded-full border px-4 py-2.5 text-[11px] font-medium ${
                  isActive
                    ? 'border-bronze bg-bronze text-white shadow-sm shadow-bronze/15'
                    : 'border-border bg-sand/70 text-ink hover:border-bronze/50 hover:bg-sand'
                }`}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            )
          })}
        </div>
      </section>

      <section className="mt-7" aria-labelledby="menu-heading">
        <div className="flex items-end justify-between gap-3 border-b border-border pb-4">
          <div>
            <h2 id="menu-heading" className="font-display text-[24px] font-semibold leading-tight tracking-[-0.025em] text-ink">
              Tavsiya etilgan taomlar
            </h2>
            <p className="mt-1.5 text-[11px] text-muted">Rayyon oshpazining shaxsiy tavsiyalari</p>
          </div>
          <span className="mb-1 rounded-full border border-border bg-sand px-3 py-1.5 text-[10px] font-medium text-bronze-dark">
            {visibleFoods.length} ta saralangan
          </span>
        </div>

        {loading ? (
          <p className="mt-8 rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted" role="status">
            Menyu yuklanmoqda...
          </p>
        ) : error ? (
          <p className="mt-8 rounded-2xl border border-error/20 bg-error-soft p-8 text-center text-sm text-error" role="alert">
            Menyuni yuklab bo‘lmadi: {error}
          </p>
        ) : visibleFoods.length > 0 ? (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {visibleFoods.map((food) => (
              <FoodCard key={food.id} food={food} onView={setSelectedDish} />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-muted">
            Hech narsa topilmadi
          </p>
        )}
      </section>

      <aside className="mt-8 flex flex-col gap-4 rounded-3xl border border-border bg-sand/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-border bg-surface text-bronze-dark" aria-hidden="true">
            <BellIcon />
          </span>
          <div>
            <h2 className="font-display text-[15px] font-semibold text-ink">Ofitsiant orqali buyurtma</h2>
            <p className="mt-1 text-[10px] leading-5 text-muted">
              Barcha taomlar yangi va sifatli mahsulotlardan tayyorlanadi. Savollaringiz bo&apos;lsa, ofitsiantni chaqiring.
            </p>
          </div>
        </div>
        <a
          className="shrink-0 rounded-full border border-bronze px-4 py-2.5 text-center text-[11px] font-semibold text-bronze-dark hover:bg-bronze hover:text-white"
          href="tel:+998"
        >
          Ofitsiantni chaqirish
        </a>
      </aside>

      <FoodModal
        food={selectedDish}
        isOpen={Boolean(selectedDish)}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  )
}

function BellIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4" />
    </svg>
  )
}

export default Menu
