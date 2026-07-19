import type { ProductCategory } from '../../types'
import { managementProductCategories } from '../../constants/productCategories'

interface CategorySelectorProps {
  value: ProductCategory
  onChange: (category: ProductCategory) => void
}

export function CategorySelector({ value, onChange }: CategorySelectorProps) {
  return (
    <select className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100" value={value} onChange={(event) => onChange(event.target.value as ProductCategory)}>
      {managementProductCategories.map((category) => <option key={category} value={category}>{category}</option>)}
    </select>
  )
}
