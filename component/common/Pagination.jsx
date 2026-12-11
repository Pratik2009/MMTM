import React from 'react'

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  ariaLabel = 'Pagination',
  showWhenSinglePage = false,
  className = 'mt-12 flex flex-wrap items-center justify-end gap-1.5',
}) {
  if (!showWhenSinglePage && totalPages <= 1) return null
  if (totalPages < 1) return null

  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)

  const pageBtnBase =
    'cursor-pointer rounded-[2px] border border-gray-300 bg-white px-2.5 py-1 text-[12px] font-medium text-[#333333] transition hover:border-[#e61e78] hover:text-[#e61e78] disabled:cursor-not-allowed disabled:opacity-45'

  return (
    <nav aria-label={ariaLabel} className={className}>
      <button
        type="button"
        onClick={() => onPageChange(1)}
        disabled={safePage === 1}
        className={pageBtnBase}
      >
        First
      </button>
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, safePage - 1))}
        disabled={safePage === 1}
        className={pageBtnBase}
      >
        Prev
      </button>

      {pageNumbers.map((pageNum) => {
        const isActive = pageNum === safePage
        return (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            aria-current={isActive ? 'page' : undefined}
            className={`cursor-pointer rounded-[2px] border px-2.5 py-1 text-[12px] font-semibold transition ${
              isActive
                ? 'border-[#e61e78] bg-[#e61e78] text-white'
                : 'border-gray-300 bg-white text-[#333333] hover:border-[#e61e78] hover:text-[#e61e78]'
            }`}
          >
            {pageNum}
          </button>
        )
      })}

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
        disabled={safePage === totalPages}
        className={pageBtnBase}
      >
        Next
      </button>
      <button
        type="button"
        onClick={() => onPageChange(totalPages)}
        disabled={safePage === totalPages}
        className={pageBtnBase}
      >
        Last
      </button>
    </nav>
  )
}
