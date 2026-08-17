import type { Page } from '../types'
import Footer from '../components/Footer'

interface AboutPageProps {
  onNavigate: (page: Page) => void
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-[#fff8f8]">
      <section className="border-b border-[#f0d5df] bg-[#fce8ef]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div>
            <span className="mb-5 inline-block rounded-full bg-white/60 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#d4607a]">Our story</span>
            <h1 className="mb-6 font-['Playfair_Display'] text-4xl font-medium leading-tight text-[#2d1a1a] sm:text-5xl">Born from a love of<br /><em className="italic text-[#d4607a]">Korean skincare</em></h1>
            <p className="max-w-md text-lg leading-relaxed text-[#9a7080]">Softéra Glow was founded in 2022 with one belief: everyone deserves access to the science-backed, gentle formulas that K-beauty is famous for. We curate only what we'd use on our own skin.</p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[3rem] bg-[#f9d0de]/40 blur-2xl" />
            <img src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=500&fit=crop&auto=format" alt="Skincare ingredients flatlay" className="relative h-80 w-full rounded-3xl object-cover shadow-xl" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 font-['Playfair_Display'] text-3xl font-medium text-[#2d1a1a]">What we stand for</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { title: 'Transparency', body: 'Full ingredient lists, no proprietary blends, no hidden fillers. What you see is exactly what you get.' },
            { title: 'Efficacy', body: 'Every product is backed by peer-reviewed dermatology research and tested on real skin types before it reaches you.' },
            { title: 'Accessibility', body: "Premium K-beauty shouldn't cost a fortune. We work directly with Korean manufacturers to keep prices fair." },
          ].map(value => (
            <div key={value.title} className="rounded-2xl border border-[#f0d5df] bg-white p-7">
              <h3 className="mb-3 font-['Playfair_Display'] text-lg font-medium text-[#2d1a1a]">{value.title}</h3>
              <div className="mb-4 h-px w-8 bg-[#e8a0b4]" />
              <p className="text-sm leading-relaxed text-[#9a7080]">{value.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#fce8ef] py-14">
        <div className="site-container px-6 text-center">
          <h2 className="mb-4 font-['Playfair_Display'] text-3xl font-medium text-[#2d1a1a]">Ready to find your routine?</h2>
          <p className="mb-7 text-sm text-[#9a7080]">Take our free skin quiz and get personalised K-beauty recommendations in under 2 minutes.</p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <button onClick={() => onNavigate('quiz')} className="rounded-full bg-[#e8a0b4] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#d4607a]">Take the skin quiz</button>
            <button onClick={() => onNavigate('contact')} className="rounded-full border border-[#e8a0b4] px-7 py-3.5 text-sm font-medium text-[#d4607a] transition-colors hover:bg-white">Get in touch</button>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
