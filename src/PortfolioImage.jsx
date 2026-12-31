import { useState } from 'react'
import './PortfolioImage.css'

function PortfolioImage({
  src,
  alt,
  placeholder,
  className = '',
  loading = 'lazy',
}) {
  const [unavailable, setUnavailable] = useState(false)
  const [imageSrc, setImageSrc] = useState(src)

  function handleImageError() {
    const extension = imageSrc.match(/\.(png|jpe?g)$/i)?.[1]?.toLowerCase()

    if (extension === 'png') {
      setImageSrc(imageSrc.replace(/\.png$/i, '.jpg'))
    } else if (extension === 'jpg') {
      setImageSrc(imageSrc.replace(/\.jpg$/i, '.jpeg'))
    } else {
      setUnavailable(true)
    }
  }

  return (
    <div
      className={`portfolio-image-frame ${className}`}
      role={unavailable ? 'img' : undefined}
      aria-label={unavailable ? `${placeholder}. Add ${src}` : undefined}
    >
      {!unavailable ? (
        <img
          src={imageSrc}
          alt={alt}
          loading={loading}
          onError={handleImageError}
        />
      ) : (
        <div className="portfolio-image-placeholder" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <rect x="4.5" y="5.5" width="23" height="21" rx="3.5" />
            <circle cx="12" cy="12.5" r="2" />
            <path d="m7.5 23 6-6 4 4 3-3 4 5" />
          </svg>
          <span>{placeholder}</span>
          <small>{src}</small>
        </div>
      )}
    </div>
  )
}

export default PortfolioImage
