import { useMemo, useState } from 'react'
import { Copy, Heart, PackagePlus, Pencil, Search, Trash2 } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { ConfirmDialog } from '../../../components/common'
import { ProductFormModal } from '../../../components/product'
import { managementProductCategories } from '../../../constants/productCategories'
import type { Product } from '../../../types'
import { formatCurrency } from '../../../utils/currency'
import { getErrorMessage } from '../../../utils/error'
import { createProduct, deleteProduct, selectProducts, selectProductsLoading, updateProduct, type ProductDraft } from '../productsSlice'

type AvailabilityFilter = 'all' | 'available' | 'unavailable' | 'favorites'
type SortOption = 'displayOrder' | 'name' | 'price' | 'newest'

interface ProductActionsProps {
  product: Product
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
  onDuplicate: (product: Product) => void
}

function ProductActions({ product, onEdit, onDelete, onDuplicate }: ProductActionsProps) {
  return (
    <div className="flex items-center justify-end gap-1">
      <button className="rounded-lg p-2 text-slate-500 transition hover:bg-brand-50 hover:text-brand-700" onClick={() => onEdit(product)} aria-label={`Edit ${product.name}`}><Pencil size={16} aria-hidden="true" /></button>
      <button className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800" onClick={() => onDuplicate(product)} aria-label={`Duplicate ${product.name}`}><Copy size={16} aria-hidden="true" /></button>
      <button className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600" onClick={() => onDelete(product)} aria-label={`Delete ${product.name}`}><Trash2 size={16} aria-hidden="true" /></button>
    </div>
  )
}

const toDraft = (product: Product): ProductDraft => ({
  name: product.name, price: product.price, category: product.category, image: product.image, description: product.description,
  favorite: product.favorite, available: product.available, displayOrder: product.displayOrder,
})

export function ProductManagementWorkspace() {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectProducts)
  const isSaving = useAppSelector(selectProductsLoading)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<'all' | Product['category']>('all')
  const [availability, setAvailability] = useState<AvailabilityFilter>('all')
  const [sort, setSort] = useState<SortOption>('displayOrder')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesSearch = !query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query)
      const matchesCategory = category === 'all' || product.category === category
      const matchesAvailability = availability === 'all' || (availability === 'favorites' ? product.favorite : availability === 'available' ? product.available : !product.available)
      return matchesSearch && matchesCategory && matchesAvailability
    }).sort((first, second) => {
      if (sort === 'name') return first.name.localeCompare(second.name)
      if (sort === 'price') return first.price - second.price
      if (sort === 'newest') return second.createdAt.localeCompare(first.createdAt)
      return first.displayOrder - second.displayOrder
    })
  }, [availability, category, products, search, sort])

  const openAddForm = () => { setEditingProduct(null); setIsFormOpen(true) }
  const toggleSelected = (id: string) => setSelectedIds((ids) => ids.includes(id) ? ids.filter((selectedId) => selectedId !== id) : [...ids, id])
  const areAllFilteredProductsSelected = filteredProducts.length > 0 && filteredProducts.every((product) => selectedIds.includes(product.id))
  const toggleAll = () => setSelectedIds(areAllFilteredProductsSelected ? [] : filteredProducts.map((product) => product.id))

  const saveProduct = async (draft: ProductDraft, imageFile?: File) => {
    try {
      if (editingProduct) {
        await dispatch(updateProduct({ id: editingProduct.id, createdAt: editingProduct.createdAt, draft, imageFile })).unwrap()
        toast.success('Product Updated')
      } else {
        await dispatch(createProduct({ draft, imageFile })).unwrap()
        toast.success('Product Added')
      }
      setIsFormOpen(false)
      setEditingProduct(null)
    } catch (error) {
      toast.error(getErrorMessage(error, 'Unable to save product.'))
    }
  }

  const removeProduct = async () => {
    if (!deletingProduct) return
    try {
      await dispatch(deleteProduct(deletingProduct.id)).unwrap()
      setSelectedIds((ids) => ids.filter((id) => id !== deletingProduct.id))
      toast.success('Product Deleted')
      setDeletingProduct(null)
    } catch (error) { toast.error(getErrorMessage(error, 'Unable to delete product.')) }
  }

  const duplicate = async (product: Product) => {
    try { await dispatch(createProduct({ draft: { ...toDraft(product), name: `${product.name} (Copy)`, displayOrder: products.length + 1 } })).unwrap(); toast.success('Product duplicated') } catch (error) { toast.error(getErrorMessage(error, 'Unable to duplicate product.')) }
  }
  const applyBulkAvailability = async (available: boolean) => {
    try {
      await Promise.all(selectedIds.map((id) => {
        const product = products.find((item) => item.id === id)
        if (!product) return Promise.resolve()
        return dispatch(updateProduct({ id: product.id, createdAt: product.createdAt, draft: { ...toDraft(product), available } })).unwrap()
      }))
      setSelectedIds([])
    } catch (error) { toast.error(getErrorMessage(error, 'Unable to update products.')) }
  }
  const removeSelected = async () => {
    try { await Promise.all(selectedIds.map((id) => dispatch(deleteProduct(id)).unwrap())); setSelectedIds([]); toast.success('Products Deleted') } catch (error) { toast.error(getErrorMessage(error, 'Unable to delete products.')) }
  }
  const updateAvailability = async (product: Product) => {
    try { await dispatch(updateProduct({ id: product.id, createdAt: product.createdAt, draft: { ...toDraft(product), available: !product.available } })).unwrap() } catch (error) { toast.error(getErrorMessage(error, 'Unable to update product.')) }
  }
  const updateFavorite = async (product: Product) => {
    try { await dispatch(updateProduct({ id: product.id, createdAt: product.createdAt, draft: { ...toDraft(product), favorite: !product.favorite } })).unwrap() } catch (error) { toast.error(getErrorMessage(error, 'Unable to update product.')) }
  }

  return (
    <section className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div><p className="text-sm font-medium text-brand-600">Catalogue</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Products</h1></div>
        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700" onClick={openAddForm}><PackagePlus size={18} aria-hidden="true" />Add Product</button>
      </div>

      <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_160px_160px_160px]">
          <label className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} aria-hidden="true" /><input className="h-11 w-full rounded-xl border border-slate-200 pl-10 pr-3 text-sm outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100" placeholder="Search name or category..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
          <select className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand-600" value={category} onChange={(event) => setCategory(event.target.value as 'all' | Product['category'])}><option value="all">All categories</option>{managementProductCategories.map((item) => <option key={item} value={item}>{item}</option>)}</select>
          <select className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand-600" value={availability} onChange={(event) => setAvailability(event.target.value as AvailabilityFilter)}><option value="all">All products</option><option value="available">Available</option><option value="unavailable">Unavailable</option><option value="favorites">Favorites</option></select>
          <select className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand-600" value={sort} onChange={(event) => setSort(event.target.value as SortOption)}><option value="displayOrder">Display order</option><option value="name">Name</option><option value="price">Price</option><option value="newest">Newest</option></select>
        </div>
      </div>

      {selectedIds.length > 0 && <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-brand-100 bg-brand-50 p-3"><p className="mr-auto text-sm font-semibold text-brand-700">{selectedIds.length} selected</p><button className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm" onClick={() => applyBulkAvailability(true)}>Enable</button><button className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm" onClick={() => applyBulkAvailability(false)}>Disable</button><button className="rounded-lg bg-rose-600 px-3 py-2 text-sm font-semibold text-white" onClick={removeSelected}>Delete</button></div>}

      {filteredProducts.length === 0 ? (
        <div className="mt-6 flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 text-center"><PackagePlus className="text-slate-400" size={36} aria-hidden="true" /><h2 className="mt-4 text-lg font-bold text-slate-800">No Products Found</h2><p className="mt-1 text-sm text-slate-500">Add a product or adjust the filters to continue.</p><button className="mt-5 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white" onClick={openAddForm}>Add Product</button></div>
      ) : (
        <>
          <div className="mt-6 hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="w-12 px-4 py-4"><input type="checkbox" className="size-4 accent-brand-600" checked={areAllFilteredProductsSelected} onChange={toggleAll} aria-label="Select all products" /></th><th className="px-4 py-4">Image</th><th className="px-4 py-4">Product</th><th className="px-4 py-4">Category</th><th className="px-4 py-4">Price</th><th className="px-4 py-4">Available</th><th className="px-4 py-4">Favorite</th><th className="px-4 py-4 text-right">Actions</th></tr></thead><tbody className="divide-y divide-slate-100">{filteredProducts.map((product) => <tr key={product.id} className="transition hover:bg-slate-50"><td className="px-4 py-3"><input type="checkbox" className="size-4 accent-brand-600" checked={selectedIds.includes(product.id)} onChange={() => toggleSelected(product.id)} aria-label={`Select ${product.name}`} /></td><td className="px-4 py-3"><img className="size-11 rounded-lg object-cover" src={product.image} alt="" /></td><td className="px-4 py-3"><p className="font-semibold text-slate-800">{product.name}</p><p className="max-w-48 truncate text-xs text-slate-400">{product.description}</p></td><td className="px-4 py-3"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{product.category}</span></td><td className="px-4 py-3 font-semibold text-slate-800">{formatCurrency(product.price)}</td><td className="px-4 py-3"><button className={`rounded-full px-2.5 py-1 text-xs font-semibold ${product.available ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`} onClick={() => void updateAvailability(product)}>{product.available ? 'Available' : 'Unavailable'}</button></td><td className="px-4 py-3"><button className={product.favorite ? 'text-rose-500' : 'text-slate-300'} onClick={() => void updateFavorite(product)} aria-label={`Toggle ${product.name} favorite`}><Heart size={18} fill={product.favorite ? 'currentColor' : 'none'} /></button></td><td className="px-4 py-3"><ProductActions product={product} onEdit={(item) => { setEditingProduct(item); setIsFormOpen(true) }} onDelete={setDeletingProduct} onDuplicate={duplicate} /></td></tr>)}</tbody></table></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:hidden">{filteredProducts.map((product) => <article key={product.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><div className="flex gap-3"><input type="checkbox" className="mt-1 size-4 accent-brand-600" checked={selectedIds.includes(product.id)} onChange={() => toggleSelected(product.id)} aria-label={`Select ${product.name}`} /><img className="size-16 rounded-xl object-cover" src={product.image} alt="" /><div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><p className="truncate font-semibold text-slate-800">{product.name}</p><p className="font-bold text-brand-600">{formatCurrency(product.price)}</p></div><p className="mt-1 text-sm text-slate-500">{product.category}</p><div className="mt-3 flex items-center justify-between"><button className={`rounded-full px-2.5 py-1 text-xs font-semibold ${product.available ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`} onClick={() => void updateAvailability(product)}>{product.available ? 'Available' : 'Unavailable'}</button><ProductActions product={product} onEdit={(item) => { setEditingProduct(item); setIsFormOpen(true) }} onDelete={setDeletingProduct} onDuplicate={duplicate} /></div></div></div></article>)}</div>
        </>
      )}

      <ProductFormModal product={editingProduct} isOpen={isFormOpen} isSaving={isSaving} onClose={() => { setIsFormOpen(false); setEditingProduct(null) }} onSubmit={saveProduct} />
      <ConfirmDialog isOpen={deletingProduct !== null} title={`Delete ${deletingProduct?.name ?? 'product'}?`} message="This product will be removed from the local catalogue." confirmLabel="Delete" onClose={() => setDeletingProduct(null)} onConfirm={removeProduct} />
    </section>
  )
}
