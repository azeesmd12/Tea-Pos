import { ImagePlus } from 'lucide-react'
import type { ChangeEvent } from 'react'

interface ImageUploadProps {
  value: string
  isUploading?: boolean
  onChange: (imageUrl: string, file?: File) => void
}

export function ImageUpload({ value, isUploading = false, onChange }: ImageUploadProps) {
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) onChange(URL.createObjectURL(selectedFile), selectedFile)
  }

  return (
    <div className="flex items-center gap-4">
      <img className="size-20 rounded-xl border border-slate-200 object-cover" src={value || 'https://placehold.co/160x160/png?text=Product'} alt="Product preview" />
      <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
        <ImagePlus size={17} aria-hidden="true" />
        {isUploading ? 'Uploading...' : 'Change image'}
        <input className="sr-only" type="file" accept="image/*" onChange={handleFileChange} />
      </label>
    </div>
  )
}
