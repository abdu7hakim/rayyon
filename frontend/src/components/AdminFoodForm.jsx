import { useEffect, useMemo, useRef, useState } from 'react'
import foodPlaceholder from '../assets/food-placeholder.svg'
import { supabase } from '../supabaseClient.js'
import { compressImageFile, formatFileSize, formatPrice } from '../utils/format.js'
import {
  CameraIcon,
  CheckCircleIcon,
  CloseIcon,
  PhotoIcon,
  TrashIcon,
} from './Icons.jsx'

const storageBucket = 'food-images'
const defaultCategories = ['Milliy taomlar', 'Fast Food', 'Ichimliklar', 'Salatlar', 'Shirinliklar']
const imageExtensionPattern = /\.(jpe?g|png|webp|gif|heic|heif|avif|svg)$/i

function isImageFile(file) {
  return Boolean(file && (file.type.startsWith('image/') || (!file.type && imageExtensionPattern.test(file.name))))
}

function AdminFoodForm({ food, existingCategories = [], onClose, onSaved }) {
  const [name, setName] = useState(food?.name ?? '')
  const [description, setDescription] = useState(food?.description ?? '')
  const [price, setPrice] = useState(food?.price ?? '')
  const [category, setCategory] = useState(food?.category ?? '')
  const [imageUrl, setImageUrl] = useState(food?.image_url ?? '')
  const [imageFile, setImageFile] = useState(null)
  const [compressionInfo, setCompressionInfo] = useState('')
  const [compressing, setCompressing] = useState(false)
  const [previewUrl, setPreviewUrl] = useState(food?.image_url || '')
  const [showUrlField, setShowUrlField] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isAvailable, setIsAvailable] = useState(food?.is_available ?? true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveStage, setSaveStage] = useState('')

  const previewObjectUrl = useRef(null)
  const cameraInputRef = useRef(null)
  const galleryInputRef = useRef(null)

  const categorySuggestions = useMemo(
    () => [...new Set([...defaultCategories, ...existingCategories.filter(Boolean)])],
    [existingCategories],
  )

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      if (previewObjectUrl.current) {
        URL.revokeObjectURL(previewObjectUrl.current)
      }
    }
  }, [])

  function clearPreviewObjectUrl() {
    if (previewObjectUrl.current) {
      URL.revokeObjectURL(previewObjectUrl.current)
      previewObjectUrl.current = null
    }
  }

  async function processSelectedFile(rawFile) {
    if (!rawFile) {
      return
    }

    if (!isImageFile(rawFile)) {
      setError('Faqat rasm faylini tanlash mumkin (JPG, PNG, WEBP, HEIC).')
      return
    }

    setError('')
    setCompressing(true)
    setCompressionInfo('')

    try {
      const processed = await compressImageFile(rawFile, {
        maxDimension: 1400,
        quality: 0.82,
      })

      clearPreviewObjectUrl()
      previewObjectUrl.current = URL.createObjectURL(processed)
      setImageFile(processed)
      setPreviewUrl(previewObjectUrl.current)

      if (processed.size < rawFile.size) {
        setCompressionInfo(
          `${formatFileSize(rawFile.size)} → ${formatFileSize(processed.size)} (siqildi)`,
        )
      } else {
        setCompressionInfo(formatFileSize(processed.size))
      }
    } catch {
      clearPreviewObjectUrl()
      previewObjectUrl.current = URL.createObjectURL(rawFile)
      setImageFile(rawFile)
      setPreviewUrl(previewObjectUrl.current)
      setCompressionInfo(formatFileSize(rawFile.size))
    } finally {
      setCompressing(false)
    }
  }

  function handleRemoveImage() {
    clearPreviewObjectUrl()
    setImageFile(null)
    setImageUrl('')
    setPreviewUrl('')
    setCompressionInfo('')
    if (cameraInputRef.current) {
      cameraInputRef.current.value = ''
    }
    if (galleryInputRef.current) {
      galleryInputRef.current.value = ''
    }
  }

  function handleDrop(event) {
    event.preventDefault()
    setIsDragging(false)
    const droppedFile = event.dataTransfer.files?.[0]
    if (droppedFile) {
      processSelectedFile(droppedFile)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Iltimos, taom nomini kiriting.')
      return
    }

    const numericPrice = Number(price)
    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setError('Narx 0 yoki undan katta raqam bo‘lishi kerak.')
      return
    }

    if (imageFile && !isImageFile(imageFile)) {
      setError('Faqat rasm faylini yuklash mumkin.')
      return
    }

    setSaving(true)
    let uploadedPath = ''

    try {
      let savedImageUrl = imageUrl.trim()

      if (imageFile) {
        setSaveStage('Rasm yuklanmoqda...')
        const safeFileName = imageFile.name.replace(/[^a-zA-Z0-9._-]/g, '-')
        const path = `${crypto.randomUUID()}-${safeFileName}`
        const { data: uploadedFile, error: uploadError } = await supabase.storage
          .from(storageBucket)
          .upload(path, imageFile, {
            cacheControl: '3600',
            contentType: imageFile.type || 'image/webp',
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

      setSaveStage('Saqlanmoqda...')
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

      await onSaved(food ? 'Taom yangilandi' : 'Yangi taom qo‘shildi')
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
          message += ` Yuklangan rasmni tozalashda ham xatolik: ${cleanupError.message}`
        }
      }

      setError(message)
    } finally {
      setSaving(false)
      setSaveStage('')
    }
  }

  const numericPricePreview = Number(price)

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-espresso/65 backdrop-blur-md sm:items-center sm:p-5"
      onClick={() => {
        if (!saving && !compressing) {
          onClose()
        }
      }}
      role="presentation"
    >
      <section
        aria-labelledby="admin-food-form-title"
        aria-modal="true"
        className="animate-sheet-up sm:animate-modal-in flex max-h-[94dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] border border-gold/25 bg-cream shadow-[0_28px_80px_rgba(0,0,0,0.4)] sm:max-h-[90vh] sm:rounded-[30px]"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        {/* Sticky Header */}
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-border bg-espresso px-5 py-4 text-cream sm:px-7 sm:py-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Menyu boshqaruvi
            </p>
            <h2
              className="mt-0.5 font-display text-[26px] font-semibold leading-tight text-cream sm:text-[30px]"
              id="admin-food-form-title"
            >
              {food ? 'Taomni tahrirlash' : 'Yangi taom qo‘shish'}
            </h2>
          </div>
          <button
            aria-label="Yopish"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/20 bg-cream/5 text-cream hover:border-gold hover:text-gold-light disabled:opacity-50"
            disabled={saving}
            onClick={onClose}
            type="button"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </header>

        {/* Scrollable Form Body */}
        <form
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
          onSubmit={handleSubmit}
        >
          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
            {/* Mobile-First Image Upload Zone */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">
                  Taom rasmi
                </span>
                {compressionInfo && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-[10.5px] font-semibold text-success">
                    <CheckCircleIcon className="h-3.5 w-3.5" />
                    {compressionInfo}
                  </span>
                )}
              </div>

              <div
                className={`relative overflow-hidden rounded-2xl border-2 border-dashed transition ${
                  isDragging
                    ? 'border-gold bg-gold/10'
                    : 'border-border bg-surface hover:border-gold/60'
                }`}
                onDragLeave={() => setIsDragging(false)}
                onDragOver={(event) => {
                  event.preventDefault()
                  setIsDragging(true)
                }}
                onDrop={handleDrop}
              >
                {/* Live 4:3 Preview matching menu cards */}
                <div className="relative aspect-[16/10] w-full bg-sand sm:aspect-[16/9]">
                  {previewUrl ? (
                    <img
                      alt="Taom rasmi ko‘rinishi"
                      className="h-full w-full object-cover"
                      src={previewUrl}
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center p-4 text-center">
                      <img
                        alt=""
                        aria-hidden="true"
                        className="mb-2 h-16 w-20 rounded-xl opacity-55"
                        src={foodPlaceholder}
                      />
                      <p className="text-[13px] font-semibold text-ink">
                        Rasm tanlang yoki suratga oling
                      </p>
                      <p className="mt-1 text-[11.5px] text-muted">
                        Telefondan yuklangan katta rasmlar avtomatik siqiladi
                      </p>
                    </div>
                  )}

                  {compressing && (
                    <div className="absolute inset-0 grid place-items-center bg-espresso/60 backdrop-blur-sm">
                      <span className="rounded-full bg-espresso/90 px-4 py-2 text-xs font-semibold text-gold-light">
                        Rasm tayyorlanmoqda...
                      </span>
                    </div>
                  )}

                  {previewUrl && !compressing && (
                    <button
                      aria-label="Rasmni olib tashlash"
                      className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/30 bg-espresso/75 px-3 py-1.5 text-[11px] font-medium text-cream backdrop-blur-md hover:bg-error"
                      onClick={handleRemoveImage}
                      type="button"
                    >
                      <TrashIcon className="h-3.5 w-3.5" />
                      Olib tashlash
                    </button>
                  )}
                </div>

                {/* Big Touch-Friendly Phone Action Buttons */}
                <div className="grid grid-cols-2 gap-2.5 border-t border-border/70 bg-sand/40 p-3">
                  {/* Direct Rear Camera Capture for Mobile */}
                  <input
                    accept="image/*"
                    capture="environment"
                    className="sr-only"
                    onChange={(event) => processSelectedFile(event.target.files?.[0] ?? null)}
                    ref={cameraInputRef}
                    type="file"
                  />
                  {/* Gallery / Files Picker */}
                  <input
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => processSelectedFile(event.target.files?.[0] ?? null)}
                    ref={galleryInputRef}
                    type="file"
                  />

                  <button
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-espresso px-3 py-2.5 text-[12.5px] font-semibold text-gold-light shadow-sm hover:bg-espresso-soft active:scale-[0.98]"
                    disabled={saving || compressing}
                    onClick={() => cameraInputRef.current?.click()}
                    type="button"
                  >
                    <CameraIcon className="h-4.5 w-4.5 text-gold" />
                    Kameradan
                  </button>

                  <button
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-gold/45 bg-surface px-3 py-2.5 text-[12.5px] font-semibold text-ink shadow-sm hover:border-espresso hover:bg-sand active:scale-[0.98]"
                    disabled={saving || compressing}
                    onClick={() => galleryInputRef.current?.click()}
                    type="button"
                  >
                    <PhotoIcon className="h-4.5 w-4.5 text-bronze-dark" />
                    Galereyadan
                  </button>
                </div>
              </div>

              {/* Optional Collapsible URL field */}
              <div className="mt-2">
                <button
                  className="text-[11.5px] font-medium text-bronze-dark underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
                  onClick={() => setShowUrlField((open) => !open)}
                  type="button"
                >
                  {showUrlField ? 'URL maydonini yashirish' : 'Yoki rasm havolasini (URL) kiritish'}
                </button>
                {showUrlField && (
                  <input
                    className="mt-2 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-[16px] text-ink outline-none focus:border-gold focus:ring-4 focus:ring-gold/12 sm:text-[14px]"
                    id="food-image-url"
                    onChange={(event) => {
                      const nextUrl = event.target.value
                      clearPreviewObjectUrl()
                      setImageFile(null)
                      setCompressionInfo('')
                      setImageUrl(nextUrl)
                      setPreviewUrl(nextUrl)
                    }}
                    placeholder="https://example.com/taom.jpg"
                    type="url"
                    value={imageUrl}
                  />
                )}
              </div>
            </div>

            {/* Name & Price */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-ink"
                  htmlFor="food-name"
                >
                  Taom nomi *
                </label>
                <input
                  className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-[16px] text-ink outline-none placeholder:text-muted/60 focus:border-gold focus:ring-4 focus:ring-gold/12 sm:text-[14.5px]"
                  id="food-name"
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Masalan: Toshkent oshi"
                  required
                  value={name}
                />
              </div>

              <div>
                <label
                  className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-ink"
                  htmlFor="food-price"
                >
                  Narxi (so‘m) *
                </label>
                <input
                  className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-[16px] tabular-nums text-ink outline-none placeholder:text-muted/60 focus:border-gold focus:ring-4 focus:ring-gold/12 sm:text-[14.5px]"
                  id="food-price"
                  inputMode="numeric"
                  min="0"
                  onChange={(event) => setPrice(event.target.value)}
                  placeholder="65000"
                  required
                  step="any"
                  type="number"
                  value={price}
                />
                {price !== '' && Number.isFinite(numericPricePreview) && numericPricePreview >= 0 && (
                  <p className="mt-1 text-[11px] font-semibold text-bronze-dark">
                    Ko‘rinishi: {formatPrice(numericPricePreview)} so‘m
                  </p>
                )}
              </div>
            </div>

            {/* Category with Quick-Tap Suggestions */}
            <div>
              <label
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-ink"
                htmlFor="food-category"
              >
                Kategoriya
              </label>
              <input
                className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-[16px] text-ink outline-none placeholder:text-muted/60 focus:border-gold focus:ring-4 focus:ring-gold/12 sm:text-[14.5px]"
                id="food-category"
                onChange={(event) => setCategory(event.target.value)}
                placeholder="Tanlang yoki yangi kategoriya yozing"
                value={category}
              />
              <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-1">
                {categorySuggestions.map((item) => {
                  const selected = category.trim() === item
                  return (
                    <button
                      className={`shrink-0 rounded-full border px-3 py-1.5 text-[11.5px] font-medium ${
                        selected
                          ? 'border-espresso bg-espresso text-gold-light'
                          : 'border-border bg-surface text-muted hover:border-gold hover:text-ink'
                      }`}
                      key={item}
                      onClick={() => setCategory(item)}
                      type="button"
                    >
                      {item}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Description */}
            <div>
              <label
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-ink"
                htmlFor="food-description"
              >
                Tavsif
              </label>
              <textarea
                className="min-h-24 w-full resize-y rounded-2xl border border-border bg-surface px-4 py-3 text-[16px] leading-6 text-ink outline-none placeholder:text-muted/60 focus:border-gold focus:ring-4 focus:ring-gold/12 sm:text-[14.5px]"
                id="food-description"
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Masalliqlar va taomning o‘ziga xos jihati haqida qisqacha..."
                rows="3"
                value={description}
              />
            </div>

            {/* Native-style Availability Toggle */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-4">
              <div>
                <p className="text-[13.5px] font-semibold text-ink">
                  Menyuda ko‘rsatish
                </p>
                <p className="text-[12px] text-muted">
                  {isAvailable
                    ? 'Hozir mijozlar menyusida ko‘rinadi'
                    : 'Vaqtincha yashirilgan (faqat adminda ko‘rinadi)'}
                </p>
              </div>
              <button
                aria-checked={isAvailable}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  isAvailable ? 'bg-success' : 'bg-sand-alt'
                }`}
                onClick={() => setIsAvailable((value) => !value)}
                role="switch"
                type="button"
              >
                <span
                  className={`absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                    isAvailable ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {error && (
              <p
                className="rounded-2xl border border-error/25 bg-error-soft px-4 py-3 text-[13px] text-error"
                role="alert"
              >
                {error}
              </p>
            )}
          </div>

          {/* Sticky Bottom Action Bar */}
          <footer className="flex shrink-0 items-center justify-end gap-2.5 border-t border-border bg-surface px-5 py-3.5 pb-safe sm:px-7 sm:py-4">
            <button
              className="min-h-[46px] flex-1 rounded-full border border-border px-5 py-2.5 text-[13.5px] font-semibold text-ink hover:bg-sand disabled:opacity-60 sm:flex-none"
              disabled={saving}
              onClick={onClose}
              type="button"
            >
              Bekor qilish
            </button>
            <button
              className="min-h-[46px] flex-[1.6] rounded-full bg-espresso px-6 py-2.5 text-[13.5px] font-semibold text-gold-light shadow-lg shadow-espresso/15 hover:bg-espresso-soft disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none sm:min-w-[160px]"
              disabled={saving || compressing}
              type="submit"
            >
              {saving ? saveStage || 'Saqlanmoqda...' : 'Saqlash'}
            </button>
          </footer>
        </form>
      </section>
    </div>
  )
}

export default AdminFoodForm
