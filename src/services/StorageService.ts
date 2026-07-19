import { getSupabaseClient } from './supabase'

const productsBucket = 'products'

export const StorageService = {
  async uploadImage(file: File): Promise<string> {
    const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const path = `${crypto.randomUUID()}.${extension}`
    const { error } = await getSupabaseClient().storage.from(productsBucket).upload(path, file, { upsert: false, contentType: file.type })
    if (error) throw error
    const { data } = getSupabaseClient().storage.from(productsBucket).getPublicUrl(path)
    return data.publicUrl
  },
}
