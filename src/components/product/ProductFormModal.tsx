import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Dialog } from '../common'
import type { Product } from '../../types'
import type { ProductDraft } from '../../features/products/productsSlice'
import { CategorySelector } from './CategorySelector'
import { ImageUpload } from './ImageUpload'

interface ProductFormModalProps {
  product: Product | null
  isOpen: boolean
  isSaving?: boolean
  onClose: () => void
  onSubmit: (draft: ProductDraft, imageFile?: File) => void
}

const defaultValues: ProductDraft = { name: '', price: 0, category: 'Tea', image: '', description: '', favorite: false, available: true, displayOrder: 0 }

export function ProductFormModal({ product, isOpen, isSaving = false, onClose, onSubmit }: ProductFormModalProps) {
  const { control, formState: { errors }, handleSubmit, register, reset } = useForm<ProductDraft>({ defaultValues })
  const [imageFile, setImageFile] = useState<File>()
  const isEditing = product !== null

  useEffect(() => {
    setImageFile(undefined)
    reset(product ? {
      name: product.name, price: product.price, category: product.category, image: product.image, description: product.description,
      favorite: product.favorite, available: product.available, displayOrder: product.displayOrder,
    } : defaultValues)
  }, [product, reset])

  const submit = (draft: ProductDraft) => onSubmit({ ...draft, image: draft.image || 'https://placehold.co/500x375/png?text=TeaPOS' }, imageFile)

  return (
    <Dialog isOpen={isOpen} title={isEditing ? 'Edit Product' : 'Add Product'} onClose={onClose}>
      <form className="max-h-[78vh] overflow-y-auto p-5" onSubmit={handleSubmit(submit)}>
        <div className="space-y-4">
          <div><p className="mb-2 text-sm font-semibold text-slate-800">Image</p><Controller control={control} name="image" render={({ field }) => <ImageUpload value={field.value} isUploading={isSaving && imageFile !== undefined} onChange={(url, file) => { field.onChange(url); setImageFile(file) }} />} /></div>
          <label className="block text-sm font-semibold text-slate-800">Product name<input className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 font-normal outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100" {...register('name', { required: 'Product name is required' })} /></label>
          {errors.name && <p className="-mt-2 text-sm text-rose-600">{errors.name.message}</p>}
          <div className="grid grid-cols-2 gap-4">
            <label className="text-sm font-semibold text-slate-800">Category<span className="mt-2 block"><Controller control={control} name="category" render={({ field }) => <CategorySelector value={field.value} onChange={field.onChange} />} /></span></label>
            <label className="text-sm font-semibold text-slate-800">Price<input className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 font-normal outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100" type="number" min="1" step="1" {...register('price', { required: 'Price is required', valueAsNumber: true, min: { value: 1, message: 'Price must be greater than 0' } })} /></label>
          </div>
          {errors.price && <p className="-mt-2 text-sm text-rose-600">{errors.price.message}</p>}
          <label className="block text-sm font-semibold text-slate-800">Description<textarea className="mt-2 min-h-20 w-full rounded-xl border border-slate-200 p-3 font-normal outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100" {...register('description')} /></label>
          <label className="block text-sm font-semibold text-slate-800">Display order<input className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 font-normal outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100" type="number" min="0" {...register('displayOrder', { valueAsNumber: true })} /></label>
          <div className="flex gap-6 text-sm font-semibold text-slate-700">
            <label className="flex items-center gap-2"><input type="checkbox" className="size-4 accent-brand-600" {...register('favorite')} />Favorite</label>
            <label className="flex items-center gap-2"><input type="checkbox" className="size-4 accent-brand-600" {...register('available')} />Available</label>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3"><button type="button" className="h-11 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60" onClick={onClose} disabled={isSaving}>Cancel</button><button className="h-11 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60" disabled={isSaving}>{isSaving ? 'Saving...' : 'Save'}</button></div>
      </form>
    </Dialog>
  )
}
