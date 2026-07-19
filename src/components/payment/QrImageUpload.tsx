import { ImagePlus } from 'lucide-react'
import type { ChangeEvent } from 'react'

interface QrImageUploadProps {
  value: string
  isUploading: boolean
  onUpload: (file: File) => void
}

export function QrImageUpload({ value, isUploading, onUpload }: QrImageUploadProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) onUpload(file)
  }

  return (
    <div className="flex items-center gap-4">
      <img className="size-24 rounded-xl border border-slate-200 bg-white object-cover p-1" src={value || 'https://placehold.co/192x192/png?text=UPI+QR'} alt="UPI QR code preview" />
      <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
        <ImagePlus size={17} aria-hidden="true" />
        {isUploading ? 'Uploading...' : value ? 'Replace QR image' : 'Upload QR image'}
        <input className="sr-only" type="file" accept="image/*" disabled={isUploading} onChange={handleChange} />
      </label>
    </div>
  )
}
