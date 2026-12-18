import { useEffect, useRef, useState } from 'react'
import foodPlaceholder from '../assets/food-placeholder.svg'
import { supabase } from '../supabaseClient.js'

const storageBucket = 'food-images'

function AdminFoodForm({ food, onClose, onSaved }) {
  const [name, setName] = useState(food?.name ?? '')
  const [description, setDescription] = useState(food?.description ?? '')
  const [price, setPrice] = useState(food?.price ?? '')
  const [category, setCategory] = useState(food?.category ?? '')
  const [imageUrl, setImageUrl] = useState(food?.image_url ?? '')
  const [imageFile, setImageFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(food?.image_url || foodPlaceholder)
  const previewObjectUrl = useRef(null)
  const [isAvailable, setIsAvailable] = useState(food?.is_available ?? true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    return () => {
      if (previewObjectUrl.current) {
        URL.revokeObjectURL(previewObjectUrl.current)
      }
    }
  }, [])

  function handleImageFileChange(file) {
    if (previewObjectUrl.current) {
      URL.revokeObjectURL(previewObjectUrl.current)
      previewObjectUrl.current = null
    }

    setImageFile(file)
    if (file) {
      previewObjectUrl.current = URL.createObjectURL(file)
      setPreviewUrl(previewObjectUrl.current)
    } else {
      setPreviewUrl(imageUrl || foodPlaceholder)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const numericPrice = Number(price)
    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setError('Narx 0 yoki undan katta raqam bo‘lishi kerak.')
      return
    }

    if (imageFile && !imageFile.type.startsWith('image/')) {
      setError('Faqat rasm faylini yuklash mumkin.')
      return
    }

    setSaving(true)
    let uploadedPath = ''

    try {
      let savedImageUrl = imageUrl.trim()

      if (imageFile) {
        const safeFileName = imageFile.name.replace(/[^a-zA-Z0-9._-]/g, '-')
        const path = `${crypto.randomUUID()}-${safeFileName}`
        const { data: uploadedFile, error: uploadError } = await supabase.storage
          .from(storageBucket)
          .upload(path, imageFile, {
            cacheControl: '3600',
            contentType: imageFile.type,
            upsert: false,
          })

        if (uploadError) {
          throw uploadError
        }

        uploadedPath = uploadedFile.path
        const { data: publicUrlData } = supabase.storage
          .from(storageBucket)
          .getPublicUrl(uploadedFile.path)
        savedImageUrl = publicUrlData.publicUrl
      }

      const foodData = {
        name: name.trim(),
        description: description.trim(),
        price: numericPrice,
        category: category.trim(),
        image_url: savedImageUrl || null,
        is_available: isAvailable,
      }
      const { error: saveError } = food?.id
        ? await supabase.from('foods').update(foodData).eq('id', food.id)
        : await supabase.from('foods').insert(foodData)

      if (saveError) {
        throw saveError
      }

      await onSaved()
    } catch (saveError) {
      let message =
        typeof saveError?.message === 'string'
          ? saveError.message
          : 'Taomni saqlashda xatolik yuz berdi.'

      if (uploadedPath) {
        const { error: cleanupError } = await supabase.storage
          .from(storageBucket)
          .remove([uploadedPath])

        if (cleanupError) {
          message += ` Yuklangan rasmni tozalashda ham xatolik yuz berdi: ${cleanupError.message}`
        }
      }

      setError(message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/25 p-4 backdrop-blur-md sm:p-6"
      onClick={() => {
        if (!saving) {
          onClose()
        }
      }}
      role="presentation"
    >
      <section
        aria-labelledby="admin-food-form-title"
        aria-modal="true"
        className="animate-modal-in my-auto w-full max-w-2xl rounded-3xl border border-white/70 bg-surface/95 p-6 shadow-[0_24px_70px_rgba(43,37,32,0.18)] backdrop-blur-xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              Menyu boshqaruvi
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-ink" id="admin-food-form-title">
              {food ? 'Taomni tahrirlash' : 'Yangi taom qo‘shish'}
            </h2>
          </div>
          <button
            aria-label="Yopish"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-sand text-xl text-ink hover:bg-sand-alt"
            disabled={saving}
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-ink" htmlFor="food-name">
              Nomi *
            </label>
            <input
              className="w-full rounded-2xl border border-border px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-4 focus:ring-bronze/10"
              id="food-name"
              onChange={(event) => setName(event.target.value)}
              required
              value={name}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-ink" htmlFor="food-price">
              Narxi (UZS) *
            </label>
            <input
              className="w-full rounded-2xl border border-border px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-4 focus:ring-bronze/10"
              id="food-price"
              min="0"
              onChange={(event) => setPrice(event.target.value)}
              required
              step="any"
              type="number"
              value={price}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-ink" htmlFor="food-category">
              Kategoriya
            </label>
            <input
              className="w-full rounded-2xl border border-border px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-4 focus:ring-bronze/10"
              id="food-category"
              onChange={(event) => setCategory(event.target.value)}
              placeholder="Masalan: Milliy taomlar"
              value={category}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-ink" htmlFor="food-description">
              Tavsif
            </label>
            <textarea
              className="min-h-24 w-full resize-y rounded-2xl border border-border px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-4 focus:ring-bronze/10"
              id="food-description"
              onChange={(event) => setDescription(event.target.value)}
              rows="3"
              value={description}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-ink" htmlFor="food-image-url">
              Rasm manzili (ixtiyoriy)
            </label>
            <input
              className="w-full rounded-2xl border border-border px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-4 focus:ring-bronze/10"
              id="food-image-url"
              onChange={(event) => {
                setImageUrl(event.target.value)
                handleImageFileChange(null)
                setPreviewUrl(event.target.value || foodPlaceholder)
              }}
              placeholder="https://..."
              type="url"
              value={imageUrl}
            />
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                accept="image/*"
                aria-label="Taom rasmi faylini tanlash"
                className="block w-full text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-sand file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-ink hover:file:bg-sand-alt"
                onChange={(event) => handleImageFileChange(event.target.files?.[0] ?? null)}
                type="file"
              />
              <img
                alt="Taom rasmi ko‘rinishi"
                className="h-20 w-28 rounded-2xl border border-border object-cover"
                src={previewUrl}
              />
            </div>
            <p className="mt-2 text-xs text-muted">
              Tanlangan rasm `food-images` bucket'iga yuklanadi.
            </p>
          </div>

          <label className="flex items-center gap-3 text-sm text-ink sm:col-span-2">
            <input
              checked={isAvailable}
              className="h-4 w-4 accent-bronze"
              onChange={(event) => setIsAvailable(event.target.checked)}
              type="checkbox"
            />
            Menyuda mavjud
          </label>

          {error && (
            <p className="rounded-2xl border border-error/20 bg-error-soft px-4 py-3 text-sm text-error sm:col-span-2" role="alert">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 pt-1 sm:col-span-2 sm:flex-row sm:justify-end">
            <button
              className="rounded-full border border-border px-5 py-3 text-sm font-medium text-ink hover:bg-sand disabled:opacity-60"
              disabled={saving}
              onClick={onClose}
              type="button"
            >
              Bekor qilish
            </button>
            <button
              className="rounded-full bg-bronze px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-bronze/15 hover:bg-bronze-dark disabled:cursor-not-allowed disabled:opacity-60"
              disabled={saving}
              type="submit"
            >
              {saving ? 'Saqlanmoqda...' : 'Saqlash'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default AdminFoodForm
