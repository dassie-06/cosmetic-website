export type Page = 'login' | 'forgot-password' | 'home' | 'about' | 'contact' | 'services' | 'shop' | 'quiz' | 'results' | 'admin'

export type SkinType = 'dry' | 'oily' | 'combination' | 'sensitive' | 'normal'

export interface Product {
  id: number
  name: string
  brand: string
  price: number
  category: string
  skinTypes: SkinType[]
  image: string
  description: string
  tag?: string
}

export interface QuizQuestion {
  id: number
  question: string
  options: { label: string; value: string; points: Record<SkinType, number> }[]
}
