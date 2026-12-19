import foodPlaceholder from '../assets/food-placeholder.svg'
import { formatPrice } from '../utils/format.js'
import { EyeIcon } from './Icons.jsx'

function FoodCard({ food, onView }) {
  return (
    <article
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/90 bg-surface shadow-[0_6px_24px_rgba(23,19,16,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:shadow-[0_18px_40px_rgba(23,19,16,0.11)] focus-within:ring-2 focus-within:ring-gold/50 sm:rounded-3xl"
      onClick={() => onView(food)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-alt">
        <img
          alt={food.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = foodPlaceholder
          }}
          src={food.image_url || foodPlaceholder}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-espresso/15 opacity-60 transition-opacity duration-300 group-hover:opacity-80"
        />
        {food.category && (
          <span className="absolute left-2.5 top-2.5 rounded-full border border-gold/30 bg-espresso/75 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-gold-light backdrop-blur-md sm:left-3 sm:top-3 sm:px-3 sm:text-[10px]">
            {food.category}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4.5">
        <h3 className="line-clamp-2 font-display text-[20px] font-semibold leading-[1.15] tracking-[-0.01em] text-ink sm:text-[23px]">
          {food.name}
        </h3>
        {food.description ? (
          <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-[1.55] text-muted sm:text-[12.5px]">
            {food.description}
          </p>
        ) : (
          <p className="mt-1.5 text-[11.5px] italic text-muted/60">
            Rayyon oshxonasidan maxsus taom
          </p>
        )}

        <div className="mt-auto pt-3.5">
          <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-3">
            <div className="min-w-0">
              <span className="block text-[14px] font-bold tabular-nums tracking-[-0.01em] text-bronze-dark sm:text-[15.5px]">
                {formatPrice(food.price)}{' '}
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted sm:text-[11px]">
                  so‘m
                </span>
              </span>
            </div>
            <button
              aria-label={`${food.name} haqida batafsil`}
              className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-full border border-border bg-cream text-ink transition group-hover:border-espresso group-hover:bg-espresso group-hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-9.5 sm:w-9.5"
              onClick={(event) => {
                event.stopPropagation()
                onView(food)
              }}
              type="button"
            >
              <EyeIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default FoodCard
