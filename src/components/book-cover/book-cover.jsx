import { coverDataURI } from '../../helpers/cover-generator'

export const BookCover = ({ title, author, color, variant }) => (
  <figure className="m-0 w-full max-w-80 shrink-0 self-center md:self-start">
    <div className="rounded-card border border-border-card bg-paper-200 p-5 shadow-[0_18px_40px_-24px_rgba(31,27,22,0.55)]">
      <img
        src={coverDataURI({ title, author, color, variant })}
        alt={`Portada de ${title}`}
        width="280"
        height="420"
        className="h-auto w-full rounded-sm transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-1deg]"
      />
    </div>
  </figure>
)
