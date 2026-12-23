import { useState, useEffect } from 'react'
import { products as initialProducts } from '../data'
import type { Page, Product } from '../types'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'

interface ShopPageProps {
  onNavigate: (p: Page) => void
}

const CATEGORIES = ['All', 'Cleanser', 'Toner', 'Essence', 'Serum', 'Ampoule', 'Moisturiser', 'Mask']

export default function ShopPage({ onNavigate }: ShopPageProps) {
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('default')
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('softeraglow_products')
      return saved ? JSON.parse(saved) : initialProducts
    } catch {
      return initialProducts
    }
  })

  useEffect(() => {
    const saved = localStorage.getItem('softeraglow_products')
    if (saved) {
      setProducts(JSON.parse(saved))
    }
  }, [])

  const filtered = (filter === 'All' ? products : products.filter(p => p.category === filter))
    .slice()
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      return 0

    })

  return (
    <div className="min-h-screen bg-[#fff8f8]">
      {/* Page header */}
      <div className="bg-[#fce8ef] border-b border-[#f0d5df]">
        <div className="site-container px-6 py-12">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1.5 text-[#9a7080] hover:text-[#d4607a] transition-colors mb-6 text-sm font-medium"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to home
          </button>
          <h1 className="font-['Playfair_Display'] text-4xl font-medium text-[#2d1a1a] mb-2">K-Beauty Collection</h1>
          <p className="text-[#9a7080] text-sm">{products.length} products · Authentic Korean skincare</p>
        </div>
      </div>

      <div className="site-container px-6 py-10">
        {/* Filters + sort bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  filter === cat
                    ? 'bg-[#e8a0b4] text-white'
                    : 'bg-[#fce8ef] text-[#9a7080] hover:bg-[#f0d5df] hover:text-[#5c2d3a]'
                }`}
              >
                {cat}
                {cat !== 'All' && (
                  <span className="ml-1 opacity-60">({products.filter(p => p.category === cat).length})</span>
                )}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="text-xs text-[#9a7080] border border-[#f0d5df] rounded-full px-4 py-1.5 bg-white focus:outline-none focus:border-[#e8a0b4] cursor-pointer appearance-none pr-8"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%239a7080' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 12px center',
            }}
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
            <option value="name">Name: A–Z</option>
          </select>
        </div>

        <p className="text-xs text-[#b89098] mb-6">{filtered.length} product{filtered.length !== 1 ? 's' : ''}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* Quiz nudge */}
        <div className="mt-16 bg-[#fce8ef] rounded-3xl p-10 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#f0d5df]">
          <div>
            <h3 className="font-['Playfair_Display'] text-xl font-medium text-[#2d1a1a] mb-1">Not sure where to start?</h3>
            <p className="text-sm text-[#9a7080]">Take our 5-question skin quiz and get a personalised K-beauty routine.</p>
          </div>
          <button
            onClick={() => onNavigate('quiz')}
            className="shrink-0 px-7 py-3.5 bg-[#e8a0b4] text-white font-medium rounded-full hover:bg-[#d4607a] transition-colors text-sm tracking-wide"
          >
            Take the skin quiz →
          </button>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
