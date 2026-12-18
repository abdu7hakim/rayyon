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
    <div className="min-h-screen bg-[#F9F6F0] text-[#30231e]">
      <header className="border-b border-[#f0e5df] bg-[#F9F6F0]">
        <div className="mx-auto flex h-[62px] max-w-[1480px] items-center justify-between px-5 sm:px-8 lg:px-11">
          <div className="flex items-center gap-4 sm:gap-8">
            <Link
              className="whitespace-nowrap font-display text-[18px] font-semibold tracking-[-0.04em] text-[#a83216] sm:text-[20px]"
              to="/"
            >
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
                        ? 'border-[#C85A32] text-[#C85A32]'
                        : 'border-transparent text-[#76645b] hover:text-[#C85A32]'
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
            <span className="inline-flex items-center gap-1 rounded-full border border-[#eadbd3] bg-[#f7eee9] px-2.5 py-1.5 text-[10px] text-[#49372f]">
              <ChairIcon />
              Stol 14
            </span>
            <button
              className="inline-flex items-center gap-1.5 rounded-md bg-[#a83216] px-3 py-2 text-[11px] font-medium text-white shadow-sm transition hover:bg-[#8e2a14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a83216]"
              type="button"
            >
              <BellIcon />
              Chaqirish
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1480px] px-4 pb-8 pt-5 sm:px-8 sm:pt-7 lg:px-11">
        {children}
      </main>

      <footer className="border-t border-[#f0e5df] bg-[#f6ede8]">
        <div className="mx-auto flex max-w-[1480px] flex-col items-center justify-between gap-3 px-5 py-5 text-[9px] text-[#705f56] sm:flex-row sm:px-8 lg:px-11">
          <div className="flex items-center gap-3">
            <span className="font-display text-[15px] font-semibold text-[#a83216]">Rayyon</span>
            <span aria-hidden="true">·</span>
            <span>© 2026 Rayyon. Barcha huquqlar himoyalangan.</span>
          </div>
          <div className="flex gap-5">
            <a className="hover:text-[#a83216]" href="#privacy">Maxfiylik siyosati</a>
            <a className="hover:text-[#a83216]" href="#terms">Foydalanish shartlari</a>
            <a className="hover:text-[#a83216]" href="#contact">Aloqa</a>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default Layout
