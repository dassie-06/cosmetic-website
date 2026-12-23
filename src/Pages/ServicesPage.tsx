import type { Page } from '../types'
import Footer from '../components/Footer'
import { useState } from 'react'

interface ServicesPageProps {
  onNavigate: (p: Page) => void
}
interface Service {
  id: number
  title: string
  category: string
  price: string
  duration: string | null
  description: string
  features: string[]
  cta: string
  ctaPage: Page
  highlight: boolean
}
const initialServices = [
  {
    id: 1,
    title: 'Personalised Skin Analysis',
    category: 'Consultation',
    price: 'Free',
    duration: '5 min',
    description: 'Our AI-powered skin quiz identifies your skin type and curates a bespoke K-beauty routine in minutes.',
    features: ['Identifies skin type', 'Product recommendations', 'Routine order guide', 'Ingredient education'],
    cta: 'Take the quiz',
    ctaPage: 'quiz' as Page,
    highlight: true,
  },
  {
    id: 2,
    title: 'Routine Building Session',
    category: 'Consultation',
    price: '$0',
    duration: '20 min',
    description: 'A live 1-on-1 video call with our skincare specialist to map out your full morning and evening K-beauty routine.',
    features: ['1-on-1 video call', 'Morning & evening routine', 'Budget-friendly curation', 'Follow-up email summary'],
    cta: 'Book a session',
    ctaPage: 'contact' as Page,
    highlight: false,
  },
  {
    id: 3,
    title: 'Curated Starter Kit',
    category: 'Product Bundle',
    price: 'From $55',
    duration: null,
    description: 'A hand-picked set of 4–5 products matched to your skin type — cleanser, toner, serum, and moisturiser from top K-brands.',
    features: ['Matched to your skin type', '4–5 full-size products', 'Step-by-step insert card', 'Free express shipping'],
    cta: 'Shop bundles',
    ctaPage: 'shop' as Page,
    highlight: false,
  },
  {
    id: 4,
    title: 'Monthly Subscription Box',
    category: 'Subscription',
    price: '$39 / mo',
    duration: 'Monthly',
    description: 'Receive a new selection of Korean skincare products each month — seasonal picks, new launches, and editor favourites.',
    features: ['5–7 products per box', 'Early access to new arrivals', 'Exclusive subscriber discounts', 'Cancel anytime'],
    cta: 'Subscribe',
    ctaPage: 'contact' as Page,
    highlight: false,
  },
  {
    id: 5,
    title: 'Gift Wrapping & Custom Note',
    category: 'Add-on',
    price: '$5',
    duration: null,
    description: 'Beautiful branded gift wrapping with a handwritten note — perfect for gifting a K-beauty routine to someone you love.',
    features: ['Branded tissue & ribbon', 'Handwritten note card', 'Available on any order', 'Same-day dispatch'],
    cta: 'Add to order',
    ctaPage: 'shop' as Page,
    highlight: false,
  },
  {
    id: 6,
    title: 'Brand Partnership',
    category: 'B2B',
    price: 'Custom',
    duration: null,
    description: 'Are you a K-beauty brand? Partner with Softéra Glow to reach a curated audience of skincare enthusiasts.',
    features: ['Co-branded campaigns', 'Dedicated product pages', 'Influencer access', 'Analytics reports'],
    cta: 'Contact us',
    ctaPage: 'contact' as Page,
    highlight: false,
  },
  
]

const categoryColors: Record<string, string> = {
  Consultation: 'bg-[#fce8ef] text-[#d4607a]',
  'Product Bundle': 'bg-[#e8f0fe] text-[#5070c0]',
  Subscription: 'bg-[#e8fce8] text-[#3a803a]',
  'Add-on': 'bg-[#fef8e8] text-[#a06020]',
  B2B: 'bg-[#f0e8fe] text-[#7040c0]',
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [services, setServices] = useState<Service[]>(() => {
  try {
    const saved = localStorage.getItem('softeraglow_services')
    return saved ? JSON.parse(saved) as Service[] : initialServices
  } catch {
    return initialServices
  }
})
  return (
    <div className="min-h-screen bg-[#fff8f8]">
      {/* Header */}
      <div className="bg-[#fce8ef] border-b border-[#f0d5df] py-14">
        <div className="max-w-6xl mx-auto px-6">
          <span className="inline-block text-xs text-[#d4607a] uppercase tracking-[0.2em] font-medium mb-4 bg-white/60 px-3 py-1.5 rounded-full">What we offer</span>
          <h1 className="font-['Playfair_Display'] text-4xl font-medium text-[#2d1a1a] mb-2">Our services</h1>
          <p className="text-[#9a7080] text-sm max-w-lg">From personalised skin analysis to curated bundles, we're here to make K-beauty simple and personal.</p>
        </div>
      </div>

      {/* Services grid */}
      <div className="site-container px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(s => (
            <div
              key={s.id}
              className={`rounded-2xl border flex flex-col ${
                s.highlight
                  ? 'bg-[#fce8ef] border-[#e8a0b4] shadow-lg shadow-pink-100'
                  : 'bg-white border-[#f0d5df]'
              }`}
            >
              {s.highlight && (
                <div className="bg-[#e8a0b4] text-white text-xs font-semibold text-center py-2 rounded-t-2xl tracking-widest uppercase">
                  Most popular
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[s.category]}`}>{s.category}</span>
                  {s.duration && <span className="text-xs text-[#9a7080]">{s.duration}</span>}
                </div>
                <h3 className="font-['Playfair_Display'] text-lg font-medium text-[#2d1a1a] mb-1">{s.title}</h3>
                <p className="font-['Playfair_Display'] text-2xl font-semibold text-[#d4607a] mb-3">{s.price}</p>
                <p className="text-sm text-[#9a7080] leading-relaxed mb-5">{s.description}</p>
                <ul className="flex flex-col gap-2 mb-6 flex-1">
                  {s.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-[#5c2d3a]">
                      <span className="w-4 h-4 rounded-full bg-[#fce8ef] flex items-center justify-center shrink-0">
                        <svg width="8" height="6" viewBox="0 0 8 6" fill="none"><path d="M1 3l2 2 4-4" stroke="#d4607a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onNavigate(s.ctaPage)}
                  className={`w-full py-3 rounded-xl text-sm font-medium transition-colors ${
                    s.highlight
                      ? 'bg-[#e8a0b4] text-white hover:bg-[#d4607a]'
                      : 'bg-[#fce8ef] text-[#d4607a] hover:bg-[#e8a0b4] hover:text-white'
                  }`}
                >
                  {s.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ strip */}
      <section className="bg-[#fce8ef] py-14">
        <div className="site-container px-6">
          <h2 className="font-['Playfair_Display'] text-3xl font-medium text-[#2d1a1a] mb-8 text-center">Common questions</h2>
          <div className="flex flex-col gap-4">
            {[
              { q: 'Are the products authentic?', a: 'Yes — every product is sourced directly from licensed Korean manufacturers or authorised distributors.' },
              { q: 'How long does shipping take?', a: 'Standard shipping is 5–7 business days. Express (2–3 days) is available at checkout.' },
              { q: 'Can I return a product?', a: 'Unopened products can be returned within 30 days. We also offer exchanges if a product doesn\'t suit your skin.' },
            ].map(faq => (
              <div key={faq.q} className="bg-white/70 rounded-xl p-5 border border-[#f9e0e8]">
                <p className="text-sm font-semibold text-[#2d1a1a] mb-1.5">{faq.q}</p>
                <p className="text-sm text-[#9a7080] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
