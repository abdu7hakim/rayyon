import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import BrandLogo from './BrandLogo.jsx'
import {
  ArrowUpRightIcon,
  ClockIcon,
  InfoCircleIcon,
  InstagramIcon,
  MapPinIcon,
  MenuBookIcon,
  PhoneIcon,
  TelegramIcon,
} from './Icons.jsx'
import { restaurantInfo } from '../config/restaurant.js'

function Layout({ children }) {
  const { pathname, hash } = useLocation()
  const isContactActive = hash === '#contact'
  const isMenuActive = !isContactActive && (pathname === '/' || pathname === '/menu')
  const isAboutActive = !isContactActive && pathname === '/about'

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.querySelector(hash)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [pathname, hash])

  const scrollToMenu = () => {
    if (pathname === '/' && hash === '#menu-heading') {
      document.querySelector('#menu-heading')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const scrollToTop = () => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-cream text-ink flex flex-col">
      {/* Prestigious Obsidian-Espresso Top Header */}
      <header className="sticky top-0 z-40 border-b border-gold/20 bg-espresso/95 text-cream backdrop-blur-xl shadow-[0_8px_30px_rgba(23,19,16,0.18)]">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-8 lg:px-12">
          <div className="flex items-center gap-6 lg:gap-10">
            <Link
              className="group flex items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              to="/"
              onClick={scrollToTop}
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 bg-gold/5 transition group-hover:border-gold/60 group-hover:bg-gold/10 sm:h-11 sm:w-11">
                <BrandLogo size="sm" tone="gold" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[26px] font-semibold tracking-[0.04em] text-gold-light sm:text-[30px]">
                  {restaurantInfo.name}
                </span>
                <span className="mt-0.5 hidden text-[9px] font-medium uppercase tracking-[0.26em] text-cream/55 sm:block">
                  Kafe &amp; Restoran
                </span>
              </span>
            </Link>

            <nav aria-label="Asosiy navigatsiya" className="hidden items-center gap-7 sm:flex">
              <Link
                aria-current={isMenuActive ? 'page' : undefined}
                className={`relative py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition ${
                  isMenuActive ? 'text-gold-light' : 'text-cream/70 hover:text-gold-light'
                }`}
                to="/#menu-heading"
                onClick={scrollToMenu}
              >
                Menyu
                {isMenuActive && (
                  <span className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
                )}
              </Link>
              <Link
                aria-current={isAboutActive ? 'page' : undefined}
                className={`relative py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition ${
                  isAboutActive ? 'text-gold-light' : 'text-cream/70 hover:text-gold-light'
                }`}
                to="/about"
                onClick={scrollToTop}
              >
                Biz haqimizda
                {isAboutActive && (
                  <span className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
                )}
              </Link>
              <a
                aria-current={isContactActive ? 'location' : undefined}
                className={`relative py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition ${
                  isContactActive ? 'text-gold-light' : 'text-cream/70 hover:text-gold-light'
                }`}
                href="#contact"
              >
                Aloqa
                {isContactActive && (
                  <span className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
                )}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-cream/10 bg-cream/5 px-3.5 py-2 text-[11px] font-medium text-cream/75 lg:inline-flex">
              <ClockIcon className="h-3.5 w-3.5 text-gold" />
              {restaurantInfo.workingHours}
            </span>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/10 px-3.5 py-2 text-[12px] font-semibold tracking-wide text-gold-light hover:border-gold hover:bg-gold hover:text-espresso sm:px-4.5"
              href={restaurantInfo.phoneHref}
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{restaurantInfo.phoneDisplay}</span>
              <span className="sm:hidden">Qo‘ng‘iroq</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-12 pt-5 sm:px-8 sm:pt-8 lg:px-12 lg:pt-10">
        {children}
      </main>

      {/* Prestigious Restaurant Info Footer */}
      <footer
        className="relative mt-auto scroll-mt-[68px] overflow-hidden border-t border-gold/25 bg-espresso text-cream pb-20 sm:scroll-mt-[76px] sm:pb-0"
        id="contact"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[700px] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.9fr]">
            {/* Brand column */}
            <div>
              <Link className="inline-flex items-center gap-3" to="/">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/35 bg-gold/5">
                  <BrandLogo size="sm" tone="gold" />
                </span>
                <div>
                  <span className="block font-display text-3xl font-semibold tracking-[0.04em] text-gold-light leading-none">
                    {restaurantInfo.name}
                  </span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.22em] text-cream/50">
                    {restaurantInfo.subtitle}
                  </span>
                </div>
              </Link>
              <p className="mt-5 max-w-sm text-[13px] leading-6 text-cream/65">
                {restaurantInfo.tagline}. Har bir mehmonimiz uchun unutilmas lahzalar va chinakam mehmondo‘stlik muhiti.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <a
                  aria-label="Instagram"
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 bg-cream/5 text-gold-light hover:border-gold hover:bg-gold hover:text-espresso"
                  href={restaurantInfo.instagramUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <InstagramIcon className="h-4.5 w-4.5" />
                </a>
                <a
                  aria-label="Telegram"
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 bg-cream/5 text-gold-light hover:border-gold hover:bg-gold hover:text-espresso"
                  href={restaurantInfo.telegramUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <TelegramIcon className="h-4.5 w-4.5" />
                </a>
                <a
                  aria-label="Telefon"
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 bg-cream/5 text-gold-light hover:border-gold hover:bg-gold hover:text-espresso"
                  href={restaurantInfo.phoneHref}
                >
                  <PhoneIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Address column */}
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Manzil
              </h3>
              <div className="mt-4 flex items-start gap-3 text-[13px] leading-6 text-cream/80">
                <MapPinIcon className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p>{restaurantInfo.address}</p>
                  <p className="mt-1 text-[12px] text-cream/55">{restaurantInfo.landmark}</p>
                </div>
              </div>
              <a
                className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-gold-light underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
                href={restaurantInfo.mapUrl}
                rel="noreferrer"
                target="_blank"
              >
                Xaritada ko‘rish
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Contact & Hours */}
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Aloqa va ish vaqti
              </h3>
              <ul className="mt-4 space-y-3 text-[13px] text-cream/80">
                <li>
                  <a
                    className="inline-flex items-center gap-3 hover:text-gold-light"
                    href={restaurantInfo.phoneHref}
                  >
                    <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
                    <span className="tabular-nums font-medium">{restaurantInfo.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex items-center gap-3 hover:text-gold-light"
                    href={restaurantInfo.instagramUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <InstagramIcon className="h-4 w-4 shrink-0 text-gold" />
                    <span>{restaurantInfo.instagramHandle}</span>
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p>{restaurantInfo.workingHours}</p>
                    <p className="text-[12px] text-cream/55">{restaurantInfo.workingDaysNote}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Bo‘limlar
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13px] text-cream/75">
                <li>
                  <Link className="hover:text-gold-light" to="/">Online menyu</Link>
                </li>
                <li>
                  <Link className="hover:text-gold-light" to="/about">Biz haqimizda</Link>
                </li>
                <li>
                  <a className="hover:text-gold-light" href={restaurantInfo.instagramUrl} rel="noreferrer" target="_blank">
                    Instagram: {restaurantInfo.instagramHandle}
                  </a>
                </li>
                <li>
                  <a className="hover:text-gold-light" href={restaurantInfo.telegramUrl} rel="noreferrer" target="_blank">
                    Telegram: {restaurantInfo.telegramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="gold-hairline my-9 h-px w-full" />

          <div className="flex flex-col items-center justify-between gap-2 text-center text-[11px] text-cream/50 sm:flex-row sm:text-left">
            <p>© {new Date().getFullYear()} {restaurantInfo.name}. Barcha huquqlar himoyalangan.</p>
            <p className="tracking-wide">Sizni kutib qolamiz · Xush kelibsiz</p>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobil navigatsiya"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-espresso/95 px-2 pt-2 backdrop-blur-xl sm:hidden pb-safe shadow-[0_-10px_30px_rgba(23,19,16,0.22)]"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-1">
          <Link
            aria-current={isMenuActive ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 rounded-2xl py-1.5 text-[10px] font-medium tracking-wide ${
              isMenuActive ? 'bg-gold/15 text-gold-light' : 'text-cream/65'
            }`}
            to="/#menu-heading"
            onClick={scrollToMenu}
          >
            <MenuBookIcon className="h-5 w-5" />
            Menyu
          </Link>
          <Link
            aria-current={isAboutActive ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 rounded-2xl py-1.5 text-[10px] font-medium tracking-wide ${
              isAboutActive ? 'bg-gold/15 text-gold-light' : 'text-cream/65'
            }`}
            to="/about"
            onClick={scrollToTop}
          >
            <InfoCircleIcon className="h-5 w-5" />
            Biz haqimizda
          </Link>
          <a
            aria-current={isContactActive ? 'location' : undefined}
            className={`flex flex-col items-center gap-1 rounded-2xl py-1.5 text-[10px] font-medium tracking-wide ${
              isContactActive ? 'bg-gold/15 text-gold-light' : 'text-cream/65'
            }`}
            href="#contact"
          >
            <MapPinIcon className="h-5 w-5" />
            Aloqa
          </a>
        </div>
      </nav>
    </div>
  )
}

export default Layout
