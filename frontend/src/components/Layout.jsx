import { Link, useLocation } from 'react-router-dom'

function ChairIcon() {
  return (
    <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 10V5h10v5M5 11h14v5H5zM7 16v3m10-3v3" />
    </svg>
  )
}

function BellIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4" />
    </svg>
  )
}

function Layout({ children }) {
  const { pathname } = useLocation()
  const navigationLinks = [
    { label: 'Menyu', to: '/' },
    { label: 'Biz haqimizda', to: '/about' },
  ]

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-cream/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[62px] max-w-[1480px] items-center justify-between px-5 sm:px-8 lg:px-11">
          <div className="flex items-center gap-4 sm:gap-8">
            <Link
              className="flex items-center gap-2 whitespace-nowrap font-display text-[18px] font-bold tracking-[-0.04em] text-bronze-dark sm:text-[20px]"
              to="/"
            >
              <img
                alt=""
                aria-hidden="true"
                className="h-9 w-9 rounded-xl object-cover ring-1 ring-border"
                src="/rayyon-logo.png"
              />
              Rayyon
            </Link>
            <nav aria-label="Asosiy navigatsiya" className="flex items-center gap-3 text-[10px] sm:gap-6 sm:text-[11px]">
              {navigationLinks.map(({ label, to }) => {
                const isActive = pathname === to

                return (
                  <Link
                    aria-current={isActive ? 'page' : undefined}
                    className={`whitespace-nowrap border-b py-2 transition ${
                      isActive
                        ? 'border-bronze text-bronze-dark'
                        : 'border-transparent text-muted hover:text-bronze-dark'
                    }`}
                    key={to}
                    to={to}
                  >
                    {label}
                  </Link>
                )
              })}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-[10px] text-ink">
              <ChairIcon />
              Stol 14
            </span>
            <button
              className="inline-flex items-center gap-1.5 rounded-full bg-bronze px-4 py-2 text-[11px] font-semibold text-white shadow-sm shadow-bronze/10 transition hover:bg-bronze-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              type="button"
            >
              <BellIcon />
              Chaqirish
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1480px] px-4 pb-10 pt-7 sm:px-8 sm:pt-9 lg:px-11">
        {children}
      </main>

      <footer className="border-t border-border bg-sand/70">
        <div className="mx-auto flex max-w-[1480px] flex-col items-center justify-between gap-3 px-5 py-5 text-[9px] text-muted sm:flex-row sm:px-8 lg:px-11">
          <div className="flex items-center gap-3">
            <img
              alt="Rayyon"
              className="h-8 w-8 rounded-lg object-cover ring-1 ring-border"
              src="/rayyon-logo.png"
            />
            <span className="font-display text-[15px] font-bold text-bronze-dark">Rayyon</span>
            <span aria-hidden="true">·</span>
            <span>© 2026 Rayyon. Barcha huquqlar himoyalangan.</span>
          </div>
          <div className="flex gap-5">
            <a className="hover:text-bronze-dark" href="#privacy">Maxfiylik siyosati</a>
            <a className="hover:text-bronze-dark" href="#terms">Foydalanish shartlari</a>
            <a className="hover:text-bronze-dark" href="#contact">Aloqa</a>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default Layout
