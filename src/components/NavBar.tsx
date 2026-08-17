import { useState } from 'react'
import logo from '../assets/SofteraGlowLogo.png'
import type { Page } from '../types'

interface NavBarProps {
  page: Page
  onNavigate: (page: Page) => void
  isLoggedIn: boolean
  isAdmin: boolean
  userName: string
  onLogout: () => void
}

const publicLinks: { label: string; target: Page }[] = [
  { label: 'Home', target: 'home' },
  { label: 'Shop', target: 'shop' },
  { label: 'Services', target: 'services' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
  { label: 'Skin Quiz', target: 'quiz' },
]

export default function NavBar({ page, onNavigate, isLoggedIn, isAdmin, userName, onLogout }: NavBarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigate = (target: Page) => {
    onNavigate(target)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isActive = (target: Page) => target === 'quiz'
    ? page === 'quiz' || page === 'results'
    : page === target

  return (
    <header className="sticky top-0 z-50 border-b border-[#f0d5df] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <button onClick={() => navigate('home')} className="flex min-w-0 shrink items-center gap-2.5 text-left hover:opacity-80" aria-label="Go to home page">
          <img src={logo} alt="Softera Glow" className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10" style={{ mixBlendMode: 'multiply' }} />
          <span className="truncate font-['Playfair_Display'] text-lg font-semibold tracking-tight text-[#2d1a1a] sm:text-xl">Softera Glow</span>
        </button>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {publicLinks.map(({ label, target }) => (
            <button key={target} onClick={() => navigate(target)} className={`text-sm font-medium tracking-wide transition-colors ${isActive(target) ? 'text-[#d4607a]' : 'text-[#9a7080] hover:text-[#2d1a1a]'}`}>
              {label}
            </button>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          {isLoggedIn ? (
            <>
              {isAdmin && <button onClick={() => navigate('admin')} className="text-sm font-medium text-[#9a7080] hover:text-[#d4607a]">Admin Dashboard</button>}
              <span className="max-w-28 truncate text-sm text-[#9a7080]">Hi, {userName}</span>
              <button onClick={onLogout} className="rounded-full border border-[#e8a0b4] px-4 py-2 text-sm font-medium text-[#d4607a] hover:bg-[#fce8ef]">Sign out</button>
            </>
          ) : (
            <button onClick={() => navigate('login')} className="rounded-full bg-[#e8a0b4] px-4 py-2 text-sm font-medium text-white hover:bg-[#d4607a]">Sign in</button>
          )}
        </div>

        <button className="shrink-0 p-2 text-[#9a7080] lg:hidden" onClick={() => setMenuOpen(open => !open)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            {menuOpen ? <path d="M5 5l12 12M17 5l-12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /> : <><line x1="3" y1="7" x2="19" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><line x1="3" y1="15" x2="19" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-[#f0d5df] bg-white px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {publicLinks.map(({ label, target }) => <button key={target} onClick={() => navigate(target)} className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${isActive(target) ? 'bg-[#fce8ef] text-[#d4607a]' : 'text-[#5c2d3a] hover:bg-[#fff8f8]'}`}>{label}</button>)}
            <div className="my-1 border-t border-[#f0d5df]" />
            {isLoggedIn ? <>
              {isAdmin && <button onClick={() => navigate('admin')} className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#5c2d3a] hover:bg-[#fff8f8]">Admin Dashboard</button>}
              <button onClick={() => { onLogout(); setMenuOpen(false) }} className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#d4607a] hover:bg-[#fce8ef]">Sign out{userName ? ` (${userName})` : ''}</button>
            </> : <button onClick={() => navigate('login')} className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#d4607a] hover:bg-[#fce8ef]">Sign in</button>}
          </div>
        </nav>
      )}
    </header>
  )
}
