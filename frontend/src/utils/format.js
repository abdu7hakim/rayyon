export function formatPrice(value) {
  const num = Number(value)
  if (!Number.isFinite(num)) {
    return '0'
  }
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return '0 KB'
  }
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/**
 * Telefondan yuklangan katta rasmlarni (masalan 5-12 MB) sifatini saqlagan holda
 * tez yuklanadigan hajmgacha kichraytiradi va siqadi.
 */
export async function compressImageFile(file, options = {}) {
  const { maxDimension = 1400, quality = 0.82 } = options

  if (!file || !file.type.startsWith('image/')) {
    return file
  }

  // SVG va GIF formatlarini o'zgartirmaymiz
  if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
    return file
  }

  // Agar rasm allaqachon kichkina bo'lsa, qayta kodlamaymiz
  if (file.size <= 350 * 1024 && (file.type === 'image/jpeg' || file.type === 'image/webp')) {
    return file
  }

  try {
    let source = null
    let width = 0
    let height = 0

    if (typeof createImageBitmap === 'function') {
      const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
      source = bitmap
      width = bitmap.width
      height = bitmap.height
    } else {
      const objectUrl = URL.createObjectURL(file)
      try {
        const img = await new Promise((resolve, reject) => {
          const el = new Image()
          el.onload = () => resolve(el)
          el.onerror = reject
          el.src = objectUrl
        })
        source = img
        width = img.naturalWidth || img.width
        height = img.naturalHeight || img.height
      } finally {
        URL.revokeObjectURL(objectUrl)
      }
    }

    if (!width || !height) {
      return file
    }

    const scale = Math.min(1, maxDimension / Math.max(width, height))
    const targetWidth = Math.max(1, Math.round(width * scale))
    const targetHeight = Math.max(1, Math.round(height * scale))

    const canvas = document.createElement('canvas')
    canvas.width = targetWidth
    canvas.height = targetHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      return file
    }

    ctx.drawImage(source, 0, 0, targetWidth, targetHeight)

    if (typeof source.close === 'function') {
      source.close()
    }

    const targetType = 'image/webp'
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, targetType, quality))

    if (!blob || blob.size === 0) {
      const jpegBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
      if (!jpegBlob || jpegBlob.size >= file.size) {
        return file
      }
      const baseName = file.name.replace(/\.[^.]+$/, '') || 'taom'
      return new File([jpegBlob], `${baseName}.jpg`, { type: 'image/jpeg' })
    }

    // Agar siqilgan fayl kattaroq bo'lib qolsa, asl faylni qaytaramiz
    if (blob.size >= file.size && file.type.startsWith('image/')) {
      return file
    }

    const baseName = file.name.replace(/\.[^.]+$/, '') || 'taom'
    const ext = blob.type === 'image/webp' ? 'webp' : 'jpg'
    return new File([blob], `${baseName}.${ext}`, { type: blob.type })
  } catch {
    return file
  }
}
