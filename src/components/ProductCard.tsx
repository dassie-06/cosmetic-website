import { useState } from 'react'
import type { Product } from '../types'

export default function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#f0d5df] hover:shadow-lg hover:shadow-pink-100 transition-all duration-300">
      <div className="relative overflow-hidden bg-[#fce8ef]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.tag && (
          <span className="absolute top-3 left-3 bg-white text-[#d4607a] text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
            {product.tag}
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs text-[#9a7080] uppercase tracking-widest mb-1">{product.category}</p>
        <h3 className="font-['Playfair_Display'] text-[#2d1a1a] text-lg font-medium leading-snug mb-1">{product.name}</h3>
        <p className="text-xs text-[#b89098] mb-3">{product.brand}</p>
        <p className="text-sm text-[#9a7080] leading-relaxed mb-4">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-['Playfair_Display'] text-[#2d1a1a] text-xl font-semibold">${product.price}</span>
          <button
            onClick={handleAdd}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              added
                ? 'bg-[#5c2d3a] text-white'
                : 'bg-[#fce8ef] text-[#d4607a] hover:bg-[#e8a0b4] hover:text-white'
            }`}
          >
            {added ? '✓ Added' : 'Add to bag'}
          </button>
        </div>
      </div>
    </div>
  )
}
