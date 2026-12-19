import { useEffect } from 'react'
import foodPlaceholder from '../assets/food-placeholder.svg'
import { restaurantInfo } from '../config/restaurant.js'
import { formatPrice } from '../utils/format.js'
import { CloseIcon, ShieldCheckIcon } from './Icons.jsx'

function FoodModal({ isOpen, onClose, food }) {
  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen || !food) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-espresso/65 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        aria-labelledby="food-modal-title"
        aria-modal="true"
        className="animate-sheet-up sm:animate-modal-in relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[28px] border border-gold/25 bg-cream shadow-[0_28px_80px_rgba(0,0,0,0.4)] sm:overflow-hidden sm:rounded-[30px] md:grid-cols-[1.08fr_0.92fr]"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        {/* Mobile drag indicator */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-2.5 z-20 h-1.5 w-11 -translate-x-1/2 rounded-full bg-white/75 backdrop-blur sm:hidden"
        />

        {/* Image side */}
        <div className="relative min-h-[260px] bg-espresso sm:min-h-[340px] md:min-h-[500px]">
          <img
            alt={food.name}
            className="h-full max-h-[360px] w-full object-cover md:max-h-none md:min-h-[500px]"
            onError={(event) => {
              event.currentTarget.onerror = null
              event.currentTarget.src = foodPlaceholder
            }}
            src={food.image_url || foodPlaceholder}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-espresso/20"
          />
          {food.category && (
            <span className="absolute left-4 top-5 rounded-full border border-gold/40 bg-espresso/75 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light backdrop-blur-md md:top-5">
              {food.category}
            </span>
          )}
          <button
            aria-label="Yopish"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-espresso/60 text-cream backdrop-blur-md hover:bg-espresso hover:text-gold-light md:hidden"
            onClick={onClose}
            type="button"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Details side */}
        <div className="relative flex flex-col p-5 sm:p-8 md:p-9 pb-safe">
          <button
            aria-label="Yopish"
            className="absolute right-5 top-5 hidden h-10 w-10 place-items-center rounded-full border border-border bg-surface text-ink hover:border-gold hover:bg-espresso hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:grid"
            onClick={onClose}
            type="button"
          >
            <CloseIcon className="h-5 w-5" />
          </button>

          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze-dark">
            {restaurantInfo.name} · Taom tavsifi
          </p>

          <h2
            className="mt-3 pr-0 font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.015em] text-ink sm:text-[42px] md:pr-10"
            id="food-modal-title"
          >
            {food.name}
          </h2>

          <div className="my-5 h-px w-16 bg-gradient-to-r from-gold to-transparent" />

          <p className="text-[14px] leading-7 text-muted sm:text-[15px]">
            {food.description ||
              'Bu taom Rayyon oshpazlari tomonidan saralangan yangi va sifatli mahsulotlardan, o‘zgacha mehr bilan tayyorlanadi.'}
          </p>

          <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-emerald/15 bg-success-soft/75 px-3.5 py-2.5 text-[12px] text-emerald">
            <ShieldCheckIcon className="h-4.5 w-4.5 shrink-0" />
            <span>Har bir taom yangi va halol mahsulotlardan tayyorlanadi.</span>
          </div>

          <div className="mt-auto pt-7">
            <div className="border-t border-border/80 pt-5">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Narxi
                </span>
                <p className="mt-1 text-2xl font-bold tabular-nums text-bronze-dark sm:text-[26px]">
                  {formatPrice(food.price)}{' '}
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    so‘m
                  </span>
                </p>
              </div>
            </div>

            <button
              className="mt-5 w-full rounded-full bg-espresso px-5 py-3.5 text-[13px] font-semibold tracking-wide text-gold-light shadow-lg shadow-espresso/15 hover:bg-espresso-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              onClick={onClose}
              type="button"
            >
              Menyuga qaytish
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodModal
