import { useState } from 'react'
import logo from '../assets/SofteraGlowLogo.png'
import type { Page } from '../types'

interface LoginPageProps {
  onLogin: (name: string, isAdmin: boolean) => void
  onNavigate: (p: Page) => void
}

type Mode = 'signin' | 'signup' | 'forgot'

export default function LoginPage({ onLogin, onNavigate }: LoginPageProps) {
  const [mode, setMode] = useState<Mode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [forgotSent, setForgotSent] = useState(false)

  const reset = (m: Mode) => { setMode(m); setError(''); setForgotSent(false) }

  
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  setError('')

  if (mode === 'forgot') {
    if (!email.trim()) {
      setError('Please enter your email address.')
      return
    }

    setForgotSent(true)
    return
  }

  if (!email || !password) {
    setError('Please fill in all fields.')
    return
  }

  if (password.length < 6) {
    setError('Password must be at least 6 characters.')
    return
  }

  if (
    email.toLowerCase() === 'admin123@gmail.com' &&
    password === '123admin'
  ) {
    onLogin('Admin', true)
    onNavigate('home')
    return
  }
if (mode === 'signup') {
  if (!name.trim()) {
    setError('Please enter your full name.')
    return
  }

  localStorage.setItem(`userName_${email}`, name.trim())

  onLogin(name.trim(), false)
  onNavigate('home')
  return
}
// =========================
// NORMAL USER LOGIN
// =========================

const savedName = localStorage.getItem(`userName_${email}`)
if (name.trim()) localStorage.setItem(`userName_${email}`, name.trim())

const displayName =
  name.trim() ||
  savedName ||
  email.split('@')[0] ||
  'User'

onLogin(displayName, false)
onNavigate('home')
}
  const sideQuote = {
    signin: { quote: '"Your skin deserves\nthe very best."', sub: '— Softéra Glow philosophy' },
    signup: { quote: '"Great skin starts\nwith the right routine."', sub: '— Softéra Glow' },
    forgot: { quote: '"We\'ve got you.\nLet\'s get you back in."', sub: '— Softéra Glow support' },
  }[mode]

  return (
    <div className="min-h-screen bg-[#fff8f8] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 relative bg-[#fce8ef] items-end p-16">
        <img
          src="https://ucarecdn.com/d72f798a-edb6-4686-b1a0-8af2555c6654/-/format/auto/-/preview/3000x3000/-/quality/lighter/10-step-skincare-routine.jpg"
          alt="Skincare flatlay"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#5c2d3a]/70 via-[#5c2d3a]/20 to-transparent" />
        <div className="relative z-10">
          <p className="font-['Playfair_Display'] text-white/90 text-4xl font-medium italic leading-tight mb-3" style={{ whiteSpace: 'pre-line' }}>
            {sideQuote.quote}
          </p>
          <p className="text-white/60 text-sm">{sideQuote.sub}</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 py-16 max-w-lg mx-auto w-full">
        {/* Back button */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-1.5 text-[#9a7080] hover:text-[#d4607a] transition-colors mb-8 self-start text-sm font-medium"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to home
        </button>

        {/* Logo */}
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 mb-10 self-start hover:opacity-80 transition-opacity">
          <img src={logo} alt="Softéra Glow" className="h-9 w-9 object-contain" style={{ mixBlendMode: 'multiply' }} />
          <span className="font-['Playfair_Display'] text-xl font-semibold text-[#2d1a1a]">Softéra Glow</span>
        </button>

        {/* Heading */}
        <h1 className="font-['Playfair_Display'] text-3xl font-medium text-[#2d1a1a] mb-2">
          {mode === 'signin' && 'Welcome back'}
          {mode === 'signup' && 'Create account'}
          {mode === 'forgot' && 'Reset password'}
        </h1>
        <p className="text-[#9a7080] text-sm mb-8">
          {mode === 'signin' && 'Sign in to your Softéra Glow account.'}
          {mode === 'signup' && 'Join Softéra Glow for personalised K-beauty.'}
          {mode === 'forgot' && "Enter your email and we'll send a reset link."}
        </p>

        {/* Forgot password — sent state */}
        {mode === 'forgot' && forgotSent ? (
          <div className="bg-[#fce8ef] rounded-2xl p-6 border border-[#f0d5df] text-center">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mx-auto mb-4 shadow-sm">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="3" y="6" width="16" height="11" rx="2" stroke="#d4607a" strokeWidth="1.5"/>
                <path d="M3 8l8 5.5L19 8" stroke="#d4607a" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <h2 className="font-['Playfair_Display'] text-lg font-medium text-[#2d1a1a] mb-1">Check your inbox</h2>
            <p className="text-sm text-[#9a7080] mb-5">A reset link has been sent to <strong className="text-[#2d1a1a]">{email}</strong>.</p>
            <button onClick={() => reset('signin')} className="text-sm text-[#d4607a] font-medium hover:underline">← Back to sign in</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode !== 'forgot' && (
              <div>
                <label className="block text-xs font-medium text-[#5c2d3a] mb-1.5 uppercase tracking-wider">Full name {mode === 'signin' && <span className="normal-case tracking-normal text-[#9a7080]">(optional)</span>}</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => { setName(e.target.value); setError('') }}
                  placeholder="Sophie Martin"
                  className="w-full px-4 py-3 bg-white border border-[#f0d5df] rounded-xl text-sm text-[#2d1a1a] placeholder-[#c9a8b4] focus:outline-none focus:border-[#e8a0b4] focus:ring-2 focus:ring-[#e8a0b4]/30 transition"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#5c2d3a] mb-1.5 uppercase tracking-wider">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError('') }}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-white border border-[#f0d5df] rounded-xl text-sm text-[#2d1a1a] placeholder-[#c9a8b4] focus:outline-none focus:border-[#e8a0b4] focus:ring-2 focus:ring-[#e8a0b4]/30 transition"
              />
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-medium text-[#5c2d3a] uppercase tracking-wider">Password</label>
                  {mode === 'signin' && (
                    <button type="button" onClick={() => reset('forgot')} className="text-xs text-[#d4607a] hover:underline font-medium">
                      Forgot password?
                    </button>
                  )}
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError('') }}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-white border border-[#f0d5df] rounded-xl text-sm text-[#2d1a1a] placeholder-[#c9a8b4] focus:outline-none focus:border-[#e8a0b4] focus:ring-2 focus:ring-[#e8a0b4]/30 transition"
                />
              </div>
            )}

            {error && <p className="text-sm text-[#d4607a]">{error}</p>}

            <button type="submit" className="mt-2 py-3.5 bg-[#e8a0b4] text-white font-medium rounded-xl hover:bg-[#d4607a] transition-colors text-sm tracking-wide">
              {mode === 'signin' && 'Sign in'}
              {mode === 'signup' && 'Create account'}
              {mode === 'forgot' && 'Send reset link'}
            </button>
          </form>
        )}

        {/* Footer links */}
        {!forgotSent && (
          <div className="mt-6 text-center flex flex-col gap-2">
            {mode === 'signin' && (
              <p className="text-sm text-[#9a7080]">
                Don't have an account?{' '}
                <button onClick={() => reset('signup')} className="text-[#d4607a] font-medium hover:underline">Create one</button>
              </p>
            )}
            {mode === 'signup' && (
              <p className="text-sm text-[#9a7080]">
                Already have an account?{' '}
                <button onClick={() => reset('signin')} className="text-[#d4607a] font-medium hover:underline">Sign in</button>
              </p>
            )}
            {mode === 'forgot' && (
              <button onClick={() => reset('signin')} className="text-sm text-[#9a7080] hover:text-[#d4607a] transition-colors">← Back to sign in</button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
