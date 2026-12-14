import { coverDataURI } from '../../helpers/cover-generator'

export const BookItem = ({ title, author, color, variant, price }) => {
  const src = coverDataURI({ title, author, color, variant })

  return (
    <div className="flex flex-col p-4 bg-paper-200 rounded-lg border border-border-card">
      <div className="w-full h-auto">
        <img
          key={title}
          src={src}
          alt={`Cover of ${title}`}
          style={{ width: '100%', height: 'auto' }}
        />
      </div>
      <div className="flex flex-col mt-3">
        <span className="line-clamp-2 min-h-[2lh] font-semibold tx-base text-ink-900">
          {title}
        </span>
        <span className="truncate tx-sm text-ink-600">{author}</span>
        <span className="text-accent-strong font-semibold mt-2">{`€ ${Number(price).toFixed(2)}`}</span>
      </div>
    </div>
  )
}
