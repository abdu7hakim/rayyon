import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo.jsx'
import {
  ArrowUpRightIcon,
  ClockIcon,
  FlameIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  SparkleIcon,
  TelegramIcon,
} from '../components/Icons.jsx'
import { restaurantInfo } from '../config/restaurant.js'

const pillars = [
  {
    title: 'Milliy Meros',
    description:
      'Avloddan avlodga o‘tib kelayotgan an’anaviy retseptlar, tirik olov va o‘zbekona samimiy mehmondo‘stlik.',
    Icon: FlameIcon,
  },
  {
    title: 'O‘zgacha Atmosfera',
    description:
      'Sokin yorug‘lik, nafis interyer va yaqinlaringiz bilan maroqli suhbat qurish uchun mukammal muhit.',
    Icon: SparkleIcon,
  },
  {
    title: 'Sifat va Halollik',
    description:
      'Har kuni saralangan yangi masalliqlar, toza oshxona va halollik tamoyillariga qat’iy sodiqlik.',
    Icon: ShieldCheckIcon,
  },
]

function About() {
  useEffect(() => {
    document.title = `Biz haqimizda | ${restaurantInfo.name}`
  }, [])

  return (
    <div className="space-y-10 pb-6 sm:space-y-14">
      {/* Hero Story Section */}
      <section className="animate-fade-in-up relative grid overflow-hidden rounded-[26px] border border-gold/25 bg-espresso text-cream shadow-[0_24px_64px_rgba(23,19,16,0.2)] sm:rounded-[34px] lg:grid-cols-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
        />

        <div className="relative min-h-[280px] bg-espresso-soft sm:min-h-[380px] lg:min-h-[480px]">
          <img
            alt={`${restaurantInfo.name} restoranining shinam va hashamatli ichki ko‘rinishi`}
            className="h-full min-h-[280px] w-full object-cover sm:min-h-[380px] lg:min-h-[480px]"
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-espresso/15 lg:bg-gradient-to-r lg:from-transparent lg:to-espresso/60"
          />
        </div>

        <div className="relative flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
            <SparkleIcon className="h-3.5 w-3.5 text-gold" />
            {restaurantInfo.subtitle}
          </span>

          <h1 className="mt-5 font-display text-[40px] font-semibold leading-[1.02] tracking-[-0.015em] text-cream sm:text-[52px] lg:text-[60px]">
            {restaurantInfo.name}{' '}
            <span className="italic font-medium text-gold-light">tarixi</span>
          </h1>

          <p className="mt-5 max-w-xl text-[14px] leading-7 text-cream/75 sm:text-[15px]">
            {restaurantInfo.description}
          </p>

          <p className="mt-6 border-l-2 border-gold pl-4 font-display text-[22px] italic leading-snug text-gold-light">
            “{restaurantInfo.tagline}.”
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="rounded-full bg-gold px-6 py-3 text-[12.5px] font-semibold text-espresso shadow-lg shadow-gold/15 hover:bg-gold-light"
              to="/"
            >
              Menyuni ko‘rish
            </Link>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-transparent px-5 py-3 text-[12.5px] font-semibold text-gold-light hover:border-gold hover:bg-gold/10"
              href={restaurantInfo.phoneHref}
            >
              <PhoneIcon className="h-4 w-4" />
              Bog‘lanish
            </a>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section aria-labelledby="about-features-heading">
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-bronze-dark">
            Bizning qadriyatlarimiz
          </p>
          <h2
            className="mt-2 font-display text-[32px] font-semibold tracking-[-0.015em] text-ink sm:text-[42px]"
            id="about-features-heading"
          >
            Nima uchun aynan {restaurantInfo.name}?
          </h2>
          <div className="gold-hairline mx-auto mt-4 h-px w-32" />
        </div>

        <div className="grid gap-4 md:grid-cols-3 sm:gap-5">
          {pillars.map(({ title, description, Icon }) => (
            <article
              className="group rounded-[26px] border border-border/90 bg-surface p-7 shadow-[0_8px_28px_rgba(23,19,16,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_40px_rgba(23,19,16,0.09)]"
              key={title}
            >
              <span className="grid h-13 w-13 place-items-center rounded-2xl border border-gold/30 bg-espresso text-gold-light transition group-hover:scale-105">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-[26px] font-semibold text-ink">
                {title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-6 text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Amenities Strip */}
      <section
        aria-label="Restoran qulayliklari"
        className="rounded-[26px] border border-border bg-sand/65 p-6 sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {restaurantInfo.amenities.map((amenity) => (
            <div
              className="rounded-2xl border border-border/80 bg-surface/90 p-5"
              key={amenity.key}
            >
              <span className="inline-block h-1.5 w-8 rounded-full bg-gold" />
              <h3 className="mt-3 font-display text-[22px] font-semibold text-ink">
                {amenity.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-5 text-muted">
                {amenity.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Contact & Location Card */}
      <section
        aria-labelledby="about-contact-heading"
        className="overflow-hidden rounded-[26px] border border-gold/25 bg-surface shadow-[0_16px_45px_rgba(23,19,16,0.06)] sm:rounded-[32px]"
      >
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 sm:p-10 lg:p-12">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-bronze-dark">
              Aloqa va manzil
            </p>
            <h2
              className="mt-2 font-display text-[32px] font-semibold leading-tight text-ink sm:text-[40px]"
              id="about-contact-heading"
            >
              Biz bilan bog‘laning
            </h2>
            <p className="mt-3 text-[13.5px] leading-6 text-muted">
              Savollaringiz bo‘lsa qo‘ng‘iroq qiling yoki ijtimoiy tarmoqlarimiz orqali yozing.
              Sizni har kuni mamnuniyat bilan kutib olamiz.
            </p>

            <dl className="mt-7 space-y-4">
              <div className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sand text-bronze-dark">
                  <MapPinIcon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Manzil
                  </dt>
                  <dd className="mt-0.5 text-[14px] font-semibold text-ink">
                    {restaurantInfo.address}
                  </dd>
                  <dd className="text-[12px] text-muted">{restaurantInfo.landmark}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sand text-bronze-dark">
                  <PhoneIcon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Telefon
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      className="text-[15px] font-bold tabular-nums text-bronze-dark hover:underline"
                      href={restaurantInfo.phoneHref}
                    >
                      {restaurantInfo.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sand text-bronze-dark">
                  <ClockIcon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Ish vaqti
                  </dt>
                  <dd className="mt-0.5 text-[14px] font-semibold text-ink">
                    {restaurantInfo.workingHours}
                  </dd>
                  <dd className="text-[12px] text-muted">{restaurantInfo.workingDaysNote}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sand text-bronze-dark">
                  <InstagramIcon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Instagram
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      className="text-[14px] font-medium text-ink hover:text-bronze-dark"
                      href={restaurantInfo.instagramUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {restaurantInfo.instagramHandle}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-[12px] font-semibold text-gold-light hover:bg-espresso-soft"
                href={restaurantInfo.mapUrl}
                rel="noreferrer"
                target="_blank"
              >
                Xaritada ochish
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-border bg-cream px-4 py-2.5 text-[12px] font-medium text-ink hover:border-gold hover:text-bronze-dark"
                href={restaurantInfo.telegramUrl}
                rel="noreferrer"
                target="_blank"
              >
                <TelegramIcon className="h-4 w-4 text-bronze-dark" />
                {restaurantInfo.telegramHandle}
              </a>
            </div>
          </div>

          {/* Prestigious Quote Panel */}
          <div className="relative flex flex-col items-center justify-center overflow-hidden bg-espresso px-8 py-14 text-center text-cream">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-[22px] border border-gold/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-gold/15 blur-3xl"
            />
            <BrandLogo size="xl" tone="gold" className="relative opacity-95" />
            <blockquote className="relative mt-6 max-w-sm">
              <p className="font-display text-[30px] italic font-medium leading-snug text-gold-light sm:text-[34px]">
                “Har bir taom — bu san’at asari, har bir tashrif — unutilmas xotira.”
              </p>
              <footer className="mt-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-cream/60">
                — {restaurantInfo.name} · {restaurantInfo.established}
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
