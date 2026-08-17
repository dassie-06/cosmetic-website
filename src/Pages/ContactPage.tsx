import type { Page } from '../types'
import Footer from '../components/Footer'

interface ContactPageProps {
  onNavigate: (p: Page) => void
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div className="min-h-screen bg-[#fff8f8]">
      {/* Header */}
      <div className="bg-[#fce8ef] border-b border-[#f0d5df] py-14">
        <div className="max-w-6xl mx-auto px-6">
          <span className="inline-block text-xs text-[#d4607a] uppercase tracking-[0.2em] font-medium mb-4 bg-white/60 px-3 py-1.5 rounded-full">Get in touch</span>
          <h1 className="font-['Playfair_Display'] text-4xl font-medium text-[#2d1a1a]">Contact us</h1>
          <p className="text-[#9a7080] text-sm mt-2">We'd love to hear from you. Our team usually replies within 24 hours.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-16 flex flex-col gap-6">
        {/* Contact info cards */}
        {[
          {
            label: 'Email',
            value: 'hello@softeraglow.com',
            icon: (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="5" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M2 7l8 5.5L18 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            ),
          },
          {
            label: 'Phone',
            value: '+885 123 4567',
            icon: (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16 13.5c-.8-.8-1.7-1.1-2.5-.3l-1.1 1.1c-.7.7-1.8.6-2.5-.1L8 12.3c-.7-.7-.8-1.8-.1-2.5l1.1-1.1c.7-.7.4-1.7-.3-2.5L7 4.5c-.8-.8-2-.8-2.8 0C2 6.8 2 11.5 7 16.5s9.7 5 11 3.5c.8-.8.8-2 0-2.8l-2-3.7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
              </svg>
            ),
          },
          {
            label: 'Location',
            value: 'Phnom Penh, Cambodia',
            icon: (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2a6 6 0 016 6c0 4-6 10-6 10S4 12 4 8a6 6 0 016-6z" stroke="currentColor" strokeWidth="1.4"/>
                <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/>
              </svg>
            ),
          },
        ].map(c => (
          <div key={c.label} className=" px-7 py-5 flex items-center gap-5">
            <div className="w-12 h-12 rounded-full bg-[#fce8ef] flex items-center justify-center text-[#d4607a] shrink-0">
              {c.icon}
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#b89098] font-medium mb-0.5">{c.label}</p>
              <p className="text-base text-[#2d1a1a] font-medium">{c.value}</p>
            </div>
          </div>
        ))}

        {/* Business hours */}
        <div className="bg-white rounded-2xl border border-[#f0d5df] px-7 py-6">
          <p className="text-xs uppercase tracking-widest text-[#d4607a] font-medium mb-5">Business hours</p>
          <div className="flex flex-col gap-3">
            {[
              { day: 'Monday – Friday', hours: '9:00 – 18:00' },
              { day: 'Saturday', hours: '10:00 – 16:00' },
              { day: 'Sunday', hours: 'Closed' },
            ].map(r => (
              <div key={r.day} className="flex items-center justify-between text-sm border-b border-[#f0d5df] last:border-0 pb-3 last:pb-0">
                <span className="text-[#2d1a1a] font-medium">{r.day}</span>
                <span className={r.hours === 'Closed' ? 'text-[#c9a8b4]' : 'text-[#9a7080]'}>{r.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
