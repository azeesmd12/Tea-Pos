import type { ProductFilterCategory } from '../../constants/categories'

interface CategoryTabsProps {
  categories: ProductFilterCategory[]
  selectedCategory: ProductFilterCategory
  onSelect: (category: ProductFilterCategory) => void
}

export function CategoryTabs({ categories, selectedCategory, onSelect }: CategoryTabsProps) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="flex w-max gap-2 pb-1">
        {categories.map((category) => {
          const isSelected = category === selectedCategory
          return (
            <button key={category} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${isSelected ? 'bg-brand-600 text-white shadow-sm' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'}`} onClick={() => onSelect(category)}>
              {category}
            </button>
          )
        })}
      </div>
    </div>
  )
}
