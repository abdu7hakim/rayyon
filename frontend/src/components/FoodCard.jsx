import foodPlaceholder from '../assets/food-placeholder.svg'

function EyeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z"
      />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  )
}

function FoodCard({ food, onView }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_10px_30px_rgba(74,58,43,0.055)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(74,58,43,0.09)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-alt">
        <img
          alt={food.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          src={food.image_url || foodPlaceholder}
        />
        <span
          className="absolute left-3 top-3 rounded-full border border-white/50 bg-white/90 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.08em] leading-none text-ink shadow-sm backdrop-blur-md"
        >
          {food.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="truncate font-display text-[16px] font-semibold leading-6 tracking-[-0.02em] text-ink">
          {food.name}
        </h3>
        <p className="mt-1 line-clamp-2 min-h-9 text-[11px] leading-[18px] text-muted">
          {food.description}
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-[13px] font-bold tabular-nums text-bronze-dark">
            {Number(food.price).toLocaleString('uz-UZ')} UZS
          </span>
          <button
            aria-label={`${food.name} haqida batafsil`}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-sand/70 text-ink transition hover:border-bronze hover:bg-bronze hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            onClick={() => onView(food)}
            type="button"
          >
            <EyeIcon />
          </button>
        </div>
      </div>
    </article>
  )
}

export default FoodCard
