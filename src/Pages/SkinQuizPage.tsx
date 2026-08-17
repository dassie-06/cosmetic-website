import { useState } from 'react'
import { quizQuestions, skinTypeInfo, products } from '../data'
import type { Page, SkinType } from '../types'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'

interface SkinQuizPageProps {
  onNavigate: (p: Page) => void
}

function QuizView({ onComplete }: { onComplete: (s: SkinType) => void }) {
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [selected, setSelected] = useState<string | null>(null)

  const question = quizQuestions[currentQ]
  const progress = (currentQ / quizQuestions.length) * 100

  const handleNext = () => {
    if (!selected) return
    const newAnswers = [...answers, selected]
    if (currentQ < quizQuestions.length - 1) {
      setAnswers(newAnswers)
      setSelected(null)
      setCurrentQ(currentQ + 1)
    } else {
      const scores: Record<SkinType, number> = { dry: 0, oily: 0, combination: 0, sensitive: 0, normal: 0 }
      newAnswers.forEach((ans, idx) => {
        const opt = quizQuestions[idx].options.find(o => o.value === ans)
        if (opt) Object.keys(opt.points).forEach(k => { scores[k as SkinType] += opt.points[k as SkinType] })
      })
      const best = (Object.keys(scores) as SkinType[]).reduce((a, b) => scores[a] > scores[b] ? a : b)
      onComplete(best)
    }
  }

  const handleBack = () => {
    setCurrentQ(currentQ - 1)
    setSelected(answers[currentQ - 1] || null)
    setAnswers(answers.slice(0, -1))
  }

  return (
    <div className="min-h-screen bg-[#fff8f8] py-16 px-6">
      <div className="site-container">
        <div className="text-center mb-10">
          <span className="inline-block text-xs text-[#d4607a] uppercase tracking-[0.2em] font-medium mb-3 bg-[#fce8ef] px-3 py-1.5 rounded-full">
            Skin type quiz
          </span>
          <h1 className="font-['Playfair_Display'] text-3xl font-medium text-[#2d1a1a]">Discover your skin type</h1>
          <p className="text-[#9a7080] text-sm mt-2">5 questions · takes about 2 minutes</p>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-[#b89098] mb-2">
            <span>Question {currentQ + 1} of {quizQuestions.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-1.5 bg-[#fce8ef] rounded-full overflow-hidden">
            <div className="h-full bg-[#e8a0b4] rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#f0d5df] p-8 shadow-sm">
          <h2 className="font-['Playfair_Display'] text-xl font-medium text-[#2d1a1a] mb-6 leading-snug">
            {question.question}
          </h2>
          <div className="flex flex-col gap-3">
            {question.options.map(opt => (
              <button
                key={opt.value}
                onClick={() => setSelected(opt.value)}
                className={`text-left px-5 py-4 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  selected === opt.value
                    ? 'bg-[#fce8ef] border-[#e8a0b4] text-[#5c2d3a] shadow-sm'
                    : 'bg-white border-[#f0d5df] text-[#2d1a1a] hover:border-[#e8a0b4] hover:bg-[#fff3f6]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors ${selected === opt.value ? 'border-[#e8a0b4] bg-[#e8a0b4]' : 'border-[#d4b0bc]'}`}>
                    {selected === opt.value && <span className="w-2 h-2 rounded-full bg-white block" />}
                  </span>
                  {opt.label}
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={!selected}
            className={`mt-7 w-full py-3.5 rounded-xl font-medium text-sm tracking-wide transition-all duration-200 ${
              selected ? 'bg-[#e8a0b4] text-white hover:bg-[#d4607a] cursor-pointer' : 'bg-[#f0d5df] text-[#c9a8b4] cursor-not-allowed'
            }`}
          >
            {currentQ < quizQuestions.length - 1 ? 'Next question →' : 'See my results →'}
          </button>
        </div>

        {currentQ > 0 && (
          <button onClick={handleBack} className="mt-4 mx-auto block text-sm text-[#9a7080] hover:text-[#d4607a] transition-colors">
            ← Go back
          </button>
        )}
      </div>
    </div>
  )
}

function ResultsView({ skinType, onNavigate, onRetake }: { skinType: SkinType; onNavigate: (p: Page) => void; onRetake: () => void }) {
  const info = skinTypeInfo[skinType]
  const recommended = products.filter(p => p.skinTypes.includes(skinType))

  return (
    <div className="min-h-screen bg-[#fff8f8] py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block text-xs text-[#d4607a] uppercase tracking-[0.2em] font-medium mb-3 bg-[#fce8ef] px-3 py-1.5 rounded-full">
            Your results
          </span>
          <h1 className="font-['Playfair_Display'] text-4xl font-medium text-[#2d1a1a] mb-2">
            You have{' '}
            <span className="italic" style={{ color: info.color }}>{info.label.toLowerCase()}</span>
          </h1>
          <p className="text-[#9a7080] text-base leading-relaxed max-w-md mx-auto">{info.description}</p>
        </div>

        {/* Traits */}
        <div className="bg-white rounded-2xl border border-[#f0d5df] p-6 mb-10">
          <h3 className="font-['Playfair_Display'] text-lg font-medium text-[#2d1a1a] mb-4">Your skin characteristics</h3>
          <ul className="grid sm:grid-cols-2 gap-3">
            {info.traits.map(t => (
              <li key={t} className="flex items-start gap-2.5 text-sm text-[#5c2d3a]">
                <span className="mt-0.5 text-[#e8a0b4] shrink-0">✦</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Recommended products */}
        <div className="mb-10">
          <h2 className="font-['Playfair_Display'] text-2xl font-medium text-[#2d1a1a] mb-2">Your personalised picks</h2>
          <p className="text-[#9a7080] text-sm mb-7">Curated for {info.label.toLowerCase()} — products your skin will love.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommended.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => onNavigate('shop')}
            className="px-7 py-3.5 bg-[#e8a0b4] text-white font-medium rounded-full hover:bg-[#d4607a] transition-colors text-sm tracking-wide"
          >
            Shop all products
          </button>
          <button
            onClick={onRetake}
            className="px-7 py-3.5 border border-[#e8a0b4] text-[#d4607a] font-medium rounded-full hover:bg-[#fce8ef] transition-colors text-sm tracking-wide"
          >
            Retake the quiz
          </button>
        </div>
      </div>
      <div className="mt-16">
        <Footer onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default function SkinQuizPage({ onNavigate }: SkinQuizPageProps) {
  const [skinResult, setSkinResult] = useState<SkinType | null>(null)

  if (skinResult) {
    return (
      <ResultsView
        skinType={skinResult}
        onNavigate={onNavigate}
        onRetake={() => setSkinResult(null)}
      />
    )
  }

  return <QuizView onComplete={setSkinResult} />
}
