type Props = {
  page: number
  totalPages: number
  onChange: (p: number) => void
}

export default function Pagination({ page, totalPages, onChange }: Props) {
  const prev = () => onChange(Math.max(1, page - 1))
  const next = () => onChange(Math.min(totalPages, page + 1))

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  const visiblePages = pages.filter(
    p => p === 1 || p === totalPages || Math.abs(p - page) <= 2
  )

  return (
    <div className="flex items-center justify-between mt-6 text-sm w-full relative">
      {/* Dãy số trang ở giữa */}
      <div className="flex flex-1 justify-center items-center gap-1">
        {visiblePages.map((p, i, arr) => (
          <span key={p} className="flex items-center">
            {i > 0 && arr[i - 1] + 1 < p && (
              <span className="px-1 text-gray-400">...</span>
            )}
            <button
              onClick={() => onChange(p)}
              className={`px-3 py-1.5 rounded-md border text-sm transition ${
                p === page
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-indigo-50 hover:border-indigo-300'
              }`}
            >
              {p}
            </button>
          </span>
        ))}
      </div>

      {/* Prev / Next ở bên phải */}
      <div className="flex items-center gap-2 absolute right-0">
        <button
          onClick={prev}
          disabled={page === 1}
          className={`px-3 py-1.5 rounded-md border text-slate-600 transition ${
            page === 1
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-white border-slate-200 hover:bg-indigo-50 hover:border-indigo-300'
          }`}
        >
          Prev
        </button>

        <button
          onClick={next}
          disabled={page === totalPages}
          className={`px-3 py-1.5 rounded-md border text-slate-600 transition ${
            page === totalPages
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-white border-slate-200 hover:bg-indigo-50 hover:border-indigo-300'
          }`}
        >
          Next
        </button>
      </div>
    </div>
  )
}
