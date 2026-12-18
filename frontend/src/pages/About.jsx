import { useEffect } from 'react'

function BowlIcon() {
  return (
    <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16a8 8 0 0 1-16 0Zm2 0V9a6 6 0 0 1 12 0v3M8 5l1 2m6-2-1 2M8 20h8" />
    </svg>
  )
}

function BurgerIcon() {
  return (
    <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10a8 8 0 0 1 16 0H4Zm-1 3h18v2H3zm2 5h14l2 2H3l2-2Zm2-3v2m4-2v2m4-2v2" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
    </svg>
  )
}

const features = [
  {
    title: 'Milliy Taomlar',
    description:
      "Avloddan avlodga o'tib kelayotgan an'anaviy retseptlar va o'zbekona mehmondo'stlik.",
    Icon: BowlIcon,
  },
  {
    title: 'Fast Food',
    description:
      "Vaqtingizni tejaydigan, yangi tayyorlangan va mazali tezkor taomlar.",
    Icon: BurgerIcon,
  },
  {
    title: 'Sifat va Halollik',
    description:
      "Har kuni saralangan yangi masalliqlar va halollik tamoyillariga sodiqlik.",
    Icon: ShieldIcon,
  },
]

function About() {
  useEffect(() => {
    document.title = 'Biz haqimizda | Rayyon'
  }, [])

  return (
    <div className="space-y-8 pb-4 font-sans text-dark-brown sm:space-y-10">
      <section className="grid overflow-hidden rounded-2xl border border-[#e9e2d7] bg-white shadow-[0_8px_28px_rgba(44,40,37,0.06)] lg:grid-cols-2">
        <div className="min-h-[280px] bg-[#e6d9c9] sm:min-h-[360px] lg:min-h-[440px]">
          <img
            alt="Rayyon restoranining shinam ichki ko'rinishi"
            className="h-full min-h-[280px] w-full object-cover sm:min-h-[360px] lg:min-h-[440px]"
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=90"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
            Rayyon haqida
          </span>
          <h1 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.03em] text-dark-brown sm:text-4xl lg:text-[42px]">
            Rayyon Tarixi
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#6d665e] sm:text-base">
            Rayyon&apos;ga xush kelibsiz — bu yerda o&apos;zbek
            dasturxoni an&apos;analari zamonaviy ta&apos;mlar bilan uchrashadi.
            Har bir mehmonimizni samimiyat bilan kutib olamiz va har bir taomni
            mehr bilan tayyorlaymiz.
          </p>
          <p className="mt-5 border-l-2 border-terracotta pl-4 text-sm leading-6 text-deep-green">
            Milliy meros, mehr bilan pishirilgan taomlar va unutilmas
            mehmondo&apos;stlik.
          </p>
        </div>
      </section>

      <section aria-labelledby="about-features-heading">
        <div className="mb-5 text-center sm:mb-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
            Bizning qadriyatlarimiz
          </p>
          <h2
            className="mt-2 font-serif text-2xl text-dark-brown sm:text-3xl"
            id="about-features-heading"
          >
            Bizni tanlash sabablari
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(({ title, description, Icon }) => (
            <article
              className="rounded-xl border border-[#e9e2d7] bg-white p-6 shadow-[0_4px_18px_rgba(44,40,37,0.04)] sm:p-7"
              key={title}
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#eaf0eb] text-deep-green">
                <Icon />
              </span>
              <h3 className="mt-5 font-serif text-xl text-dark-brown">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#6d665e]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <blockquote className="rounded-2xl bg-deep-green px-6 py-9 text-center text-white shadow-[0_8px_24px_rgba(30,58,47,0.12)] sm:px-10 sm:py-12">
        <span aria-hidden="true" className="font-serif text-4xl leading-none text-[#e7b59d]">
          “
        </span>
        <p className="mt-2 font-serif text-2xl leading-snug sm:text-3xl">
          Har bir taom - bu san&apos;at asari.
        </p>
      </blockquote>
    </div>
  )
}

export default About
