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
      <section className="grid gap-7 rounded-lg border border-[#f1e7e1] bg-white p-5 shadow-[0_4px_18px_rgba(80,48,32,0.045)] sm:grid-cols-[1.15fr_0.85fr] sm:items-center sm:px-8 sm:py-7 lg:gap-12 lg:px-10">
        <div className="py-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d9e3dd] bg-[#f0f5f1] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-[#456357]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#456357]" />
            Gastronomik tajriba · Ochiq oshxona
          </span>
          <h1 className="mt-4 font-display text-[32px] leading-[1.12] tracking-[-0.04em] text-[#211a17] sm:text-[38px]">
            Rayyon lazzatlari <span className="italic text-[#a83216]">an&apos;anasi</span>
          </h1>
          <p className="mt-3 max-w-[580px] text-[12px] leading-5 text-[#76665e]">
            O&apos;zbek oshpazlik merosi va zamonaviy gastronomiya uyg&apos;unligi.
            Asriy retseptlar asosida saralangan pokiza ta&apos;mlar to&apos;plami.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#f1e7e1] pt-3 text-[10px] text-[#624f46]">
            <span className="inline-flex items-center gap-1.5"><FireIcon /> Tirik olov va tandir</span>
            <span className="inline-flex items-center gap-1.5"><span className="text-[#a83216]">◈</span> 100% organik mahsulotlar</span>
            <span className="inline-flex items-center gap-1.5"><span className="text-[#a83216]">✿</span> Bosh oshpaz saralashi</span>
          </div>
        </div>
        <div className="relative min-h-[210px] overflow-hidden rounded-md bg-[#e6d5c6] sm:min-h-[245px]">
          <img
            alt="Dasturxonda tortilgan milliy taomlar"
            className="absolute inset-0 h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/5" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded bg-white/95 px-3 py-2.5 shadow-md">
            <div>
              <h2 className="font-display text-[15px] text-[#2e221d]">Rayyon dasturxoni</h2>
              <p className="mt-0.5 text-[9px] text-[#76665e]">Har bir taom alohida e&apos;tibor bilan</p>
            </div>
            <span className="text-lg text-[#a83216]" aria-hidden="true">✣</span>
          </div>
        </div>
      </section>

      <section aria-label="Menyu taomlarini izlash va saralash" className="mt-5">
        <div className="flex gap-3">
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-[#f0e5df] bg-white px-3 py-2.5 text-[#866f63] shadow-[0_2px_8px_rgba(80,48,32,0.035)]">
            <SearchIcon />
            <span className="sr-only">Taomlarni qidirish</span>
            <input
              className="w-full border-0 bg-transparent text-[11px] text-[#30231e] outline-none placeholder:text-[#a39188]"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Taomlarni qidirish..."
              type="search"
              value={searchQuery}
            />
          </label>
          <button
            aria-label="Filtr"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#f0e5df] bg-white px-3 text-[11px] text-[#49372f] shadow-[0_2px_8px_rgba(80,48,32,0.035)] transition hover:bg-[#f7eee9]"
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
                className={`shrink-0 rounded-lg border px-3 py-2 text-[10px] transition ${
                  isActive
                    ? 'border-[#164c3c] bg-[#164c3c] text-white'
                    : 'border-[#f0e5df] bg-[#f7eee9] text-[#58463d] hover:border-[#d8c6bc] hover:bg-[#f2e7e0]'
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
        <div className="flex items-end justify-between gap-3 border-b border-[#f0e5df] pb-3">
          <div>
            <h2 id="menu-heading" className="font-display text-[21px] leading-tight text-[#2b211c]">
              Tavsiya etilgan taomlar
            </h2>
            <p className="mt-1 text-[10px] text-[#806f66]">Rayyon oshpazining shaxsiy tavsiyalari</p>
          </div>
          <span className="mb-1 rounded-full border border-[#efcfc1] bg-[#f9e9e2] px-2.5 py-1 text-[9px] text-[#a83216]">
            {visibleFoods.length} ta saralangan
          </span>
        </div>

        {loading ? (
          <p className="mt-8 rounded-md border border-[#f1e7e1] bg-white p-8 text-center text-sm text-[#806f66]" role="status">
            Menyu yuklanmoqda...
          </p>
        ) : error ? (
          <p className="mt-8 rounded-md border border-red-200 bg-white p-8 text-center text-sm text-red-700" role="alert">
            Menyuni yuklab bo‘lmadi: {error}
          </p>
        ) : visibleFoods.length > 0 ? (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {visibleFoods.map((food) => (
              <FoodCard key={food.id} food={food} onView={setSelectedDish} />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-md border border-dashed border-[#e7d8d0] p-8 text-center text-sm text-[#806f66]">
            Hech narsa topilmadi
          </p>
        )}
      </section>

      <aside className="mt-5 flex flex-col gap-3 rounded-md border border-[#efdfd7] bg-[#f7eee9] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#efddd4] text-[#a83216]" aria-hidden="true">
            <BellIcon />
          </span>
          <div>
            <h2 className="font-display text-[14px] text-[#33251f]">Ofitsiant orqali buyurtma</h2>
            <p className="mt-0.5 text-[9px] leading-4 text-[#806f66]">
              Barcha taomlar yangi va sifatli mahsulotlardan tayyorlanadi. Savollaringiz bo&apos;lsa, ofitsiantni chaqiring.
            </p>
          </div>
        </div>
        <a
          className="shrink-0 rounded-md border border-[#a83216] px-3 py-2 text-center text-[10px] text-[#a83216] transition hover:bg-[#a83216] hover:text-white"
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
