'use client'

import { useEffect, useId, useRef } from 'react'

export default function VideoPopup({
  isOpen,
  videoId,
  title = 'Merck Foundation YouTube Video',
  onClose,
}) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && videoId) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [isOpen, videoId])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }

    dialog.addEventListener('close', handleClose)

    // Fallback for browsers without native `closedby="any"` support
    let removeOutsideListeners = null
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect()
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
      }
      let pressedOutside = false
      const onPointerDown = (e) => {
        pressedOutside = outside(e)
      }
      const onPointerUp = (e) => {
        if (pressedOutside && outside(e)) {
          dialog.close()
        }
        pressedOutside = false
      }
      dialog.addEventListener('pointerdown', onPointerDown)
      dialog.addEventListener('pointerup', onPointerUp)
      removeOutsideListeners = () => {
        dialog.removeEventListener('pointerdown', onPointerDown)
        dialog.removeEventListener('pointerup', onPointerUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      if (removeOutsideListeners) removeOutsideListeners()
    }
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-2rem)] max-w-[540px] rounded-[6px] bg-white p-4 shadow-2xl open:block"
    >
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <h1
          id={titleId}
          className="line-clamp-1 pr-3 text-[15px] font-semibold text-[#35017C]"
        >
          {title}
        </h1>
        <form method="dialog">
          <button
            type="submit"
            autoFocus
            aria-label="Close video"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[26px] leading-none text-gray-500 transition hover:bg-gray-100 hover:text-black"
          >
            &times;
          </button>
        </form>
      </div>

      <div className="mt-4 aspect-[4/3] w-full overflow-hidden bg-black">
        {isOpen && videoId && (
          <iframe
            key={videoId}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}
      </div>
    </dialog>
  )
}
