import React from 'react'

/**
 * Decorative flower accent slot.
 * Renders the flower image when `src` is provided, and skips rendering
 * a broken <img> tag when `src` is empty.
 */
export default function DecorativeFlower({ src = '', className = '' }) {
  if (!src) return null

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  )
}
