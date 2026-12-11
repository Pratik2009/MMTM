import React from 'react'

/**
 * Renders an <img> when `src` is provided, or reserves clean empty space
 * with the same aspect ratio so the layout stays intact until images are added.
 */
export default function ImageSlot({
  src = '',
  alt = '',
  className = '',
  imgClassName = 'h-full w-full object-cover',
  placeholderClassName = 'bg-[#eeeeee]',
  children,
}) {
  return (
    <div
      className={`relative overflow-hidden ${
        src ? '' : placeholderClassName
      } ${className}`}
    >
      {src ? (
        <img src={src} alt={alt} className={imgClassName} />
      ) : (
        <div
          aria-hidden={!alt ? 'true' : undefined}
          role={alt ? 'img' : undefined}
          aria-label={alt || undefined}
          className="h-full w-full"
        />
      )}
      {children}
    </div>
  )
}
