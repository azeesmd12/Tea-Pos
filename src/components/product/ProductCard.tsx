import { Heart } from 'lucide-react'
import type { Product } from '../../types'
import { formatCurrency } from '../../utils/currency'

interface ProductCardProps {
  product: Product
  onClick: (product: Product) => void
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const handleClick = () => {
    if (product.available) onClick(product)
  }

  return (
    <button className="group relative overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-slate-200 transition duration-200 hover:-translate-y-1 hover:shadow-md active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75" onClick={handleClick} disabled={!product.available}>
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img className="size-full object-cover transition duration-300 group-hover:scale-105" src={product.image} alt={product.name} />
        {product.favorite && <span className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-white/95 text-rose-500 shadow-sm"><Heart size={16} fill="currentColor" aria-label="Favorite product" /></span>}
        {!product.available && <span className="absolute inset-0 flex items-center justify-center bg-slate-950/55 text-sm font-semibold text-white">Out of stock</span>}
      </div>
      <div className="p-3 sm:p-4">
        <p className="truncate font-semibold text-slate-800">{product.name}</p>
        <p className="mt-1 text-sm font-bold text-brand-600">{formatCurrency(product.price)}</p>
      </div>
    </button>
  )
}
