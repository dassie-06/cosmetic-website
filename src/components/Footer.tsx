import logo from '../assets/SofteraGlowLogo.png'
import type { Page } from '../types'

interface FooterProps {
  onNavigate: (p: Page) => void
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#f0d5df] py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img src={logo} alt="Softéra Glow" className="h-8 w-8 object-contain" style={{ mixBlendMode: 'multiply' }} />
          <span className="font-['Playfair_Display'] text-xl font-semibold text-[#2d1a1a]">Softéra Glow</span>
        </button>
        <p className="text-xs text-[#b89098]">© 2026 Softéra Glow. All rights reserved.</p>
        <div className="flex gap-5 text-xs text-[#9a7080]">
          <a href="#" className="hover:text-[#d4607a] transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#d4607a] transition-colors">Terms</a>
          <a href="#" className="hover:text-[#d4607a] transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  )
}
