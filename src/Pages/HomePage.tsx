import type { Page } from '../types'
import Footer from '../components/Footer'

interface HomePageProps {
  onNavigate: (p: Page) => void
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#fce8ef]">
        <div className="site-container px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs text-[#d4607a] uppercase tracking-[0.2em] font-medium mb-5 bg-white/60 px-3 py-1.5 rounded-full">
              K-Beauty · Glass Skin ·
            </span>
            <h1 className="font-['Playfair_Display'] text-5xl lg:text-6xl font-medium text-[#2d1a1a] leading-[1.1] mb-6">
              Korean skincare<br />
              <em className="italic text-[#d4607a]">for glass skin</em>
            </h1>
            <p className="text-[#9a7080] text-lg leading-relaxed mb-8 max-w-md">
              The best of K-beauty — COSRX, Laneige, Dr. Jart+, Innisfree and more. Curated by Softéra Glow, delivered to you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate('quiz')}
                className="px-7 py-3.5 bg-[#d4607a] text-white font-medium rounded-full hover:bg-[#b84d68] transition-colors text-sm tracking-wide"
              >
                Take the skin quiz
              </button>
              <button
                onClick={() => onNavigate('shop')}
                className="px-7 py-3.5 border border-[#e8a0b4] text-[#d4607a] font-medium rounded-full hover:bg-white transition-colors text-sm tracking-wide"
              >
                Shop all products
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-[#f9d0de]/40 rounded-[3rem] blur-2xl" />
            <img
              src="https://luminousbeauty.nl/cdn/shop/articles/foto_blogpost_c7366b7e-7fb9-4a23-82ea-f4de474cd23f.jpg?v=1724231786"
              alt="Skincare products arrangement"
              className="relative w-full h-[420px] lg:h-[520px] object-cover rounded-3xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Quiz CTA strip */}
      <section className="bg-white border-y border-[#f0d5df] py-6">
        <div className="site-container px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#fce8ef] flex items-center justify-center text-[#d4607a]">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 1.5C9 1.5 3 6 3 10.5a6 6 0 0012 0C15 6 9 1.5 9 1.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
                <path d="M9 10.5v-3M9 12.5v.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="text-[#2d1a1a] text-sm font-medium">
              Not sure which products are right for you?{' '}
              <span className="text-[#9a7080] font-normal">Our 5-question quiz finds your match.</span>
            </p>
          </div>
          <button
            onClick={() => onNavigate('quiz')}
            className="shrink-0 px-5 py-2.5 bg-[#fce8ef] text-[#d4607a] text-sm font-medium rounded-full hover:bg-[#e8a0b4] hover:text-white transition-colors"
          >
            Find my skin type →
          </button>
        </div>
      </section>

      {/* Brand strip */}
      <section className="bg-[#fff8f8] border-b border-[#f0d5df] py-8">
        <div className="site-container px-6">
          <p className="text-xs text-[#b89098] uppercase tracking-widest text-center mb-6">Authentic brands from Korea</p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {['COSRX', 'Laneige', 'Innisfree', 'Some By Mi', 'Dear, Klairs', 'Skin1004', 'Dr. Jart+', 'Missha', 'Etude House', 'The Face Shop'].map(b => (
              <span key={b} className="font-['Playfair_Display'] text-sm text-[#c9a8b4] hover:text-[#d4607a] transition-colors cursor-default font-medium tracking-wide">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Why K-Beauty */}
      <section className="bg-[#fce8ef] py-16">
        <div className="site-container px-6">
          <h2 className="font-['Playfair_Display'] text-3xl font-medium text-[#2d1a1a] mb-10 text-center">Why K-Beauty?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { title: '10-step routine', body: 'K-beauty pioneered layering lightweight formulas for glass skin that glows from within.' },
              { title: 'Ingredient-first', body: 'Snail mucin, centella, fermented yeast — Korean brands use actives that actually work.' },
              { title: 'Personalised picks', body: 'Take our skin quiz and get a curated K-beauty routine tailored to your exact skin type.' },
            ].map(f => (
              <div key={f.title} className="bg-white/60 rounded-2xl p-8 border border-[#f9e0e8]">
                <h3 className="font-['Playfair_Display'] text-lg font-medium text-[#2d1a1a] mb-3">{f.title}</h3>
                <div className="w-8 h-px bg-[#e8a0b4] mb-4" />
                <p className="text-sm text-[#9a7080] leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
