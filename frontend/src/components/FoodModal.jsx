import foodPlaceholder from '../assets/food-placeholder.svg'

function FoodModal({ isOpen, onClose, food }) {
  if (!isOpen || !food) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/25 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        aria-labelledby="food-modal-title"
        aria-modal="true"
        className="animate-modal-in relative my-auto grid w-full max-w-4xl overflow-hidden rounded-3xl border border-white/70 bg-surface/95 shadow-[0_24px_70px_rgba(43,37,32,0.18)] backdrop-blur-xl md:grid-cols-2"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="min-h-[220px] bg-sand-alt md:min-h-[500px]">
          <img
            alt={food.name}
            className="h-full min-h-[220px] max-h-[360px] w-full object-cover md:max-h-none md:min-h-[500px]"
            src={food.image_url || foodPlaceholder}
          />
        </div>

        <div className="relative flex flex-col p-5 sm:p-8">
          <button
            aria-label="Yopish"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-border bg-surface/90 text-xl leading-none text-ink shadow-sm backdrop-blur-md hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            onClick={onClose}
            type="button"
          >
            ×
          </button>

          <span className="mr-12 inline-flex w-fit rounded-full border border-border bg-sand px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
            {food.category}
          </span>
          <h2
            className="mt-5 pr-10 font-display text-3xl leading-tight tracking-[-0.035em] text-ink sm:text-[40px]"
            id="food-modal-title"
          >
            {food.name}
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted">
            {food.description}
          </p>

          <div className="mt-auto pt-6">
            <p className="text-xl font-bold tabular-nums text-bronze-dark">
              {Number(food.price).toLocaleString('uz-UZ')} UZS
            </p>
            <button
              className="mt-5 w-full rounded-full bg-bronze px-5 py-3.5 text-sm font-semibold text-white shadow-sm shadow-bronze/15 hover:bg-bronze-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              type="button"
            >
              Ofitsiantni chaqirish
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodModal
