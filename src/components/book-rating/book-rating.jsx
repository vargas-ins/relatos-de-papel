import { FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa'

const STARS = [1, 2, 3, 4, 5]

const StarIcon = ({ position, rating }) => {
  if (rating >= position) return <FaStar />
  if (rating >= position - 0.5) return <FaStarHalfAlt />
  return <FaRegStar />
}

export const BookRating = ({ rating }) => (
  <div className="flex items-center gap-2">
    <span
      role="img"
      aria-label={`Valoración de ${rating} sobre 5`}
      className="flex gap-0.5 text-[#c98a2b]"
    >
      {STARS.map((position) => (
        <StarIcon key={position} position={position} rating={rating} />
      ))}
    </span>
    <span className="text-sm font-semibold text-ink-600" aria-hidden="true">
      {rating.toFixed(1)}
    </span>
  </div>
)
