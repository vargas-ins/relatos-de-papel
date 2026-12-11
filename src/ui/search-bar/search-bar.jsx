import { useCallback } from 'react'
import { FaSearch } from 'react-icons/fa'
import { useSearchParams } from 'react-router'
import { cn } from '../../helpers/merge-classes'

const MAX_CHARACTER_SEARCH = 400

export const SearchBar = ({ className }) => {
  const [, setSearchParams] = useSearchParams()

  const handleOnChange = useCallback(
    (e) => {
      const value = String(e.target.value)
      if (value.length > MAX_CHARACTER_SEARCH) return

      setSearchParams({ search: value })
    },
    [setSearchParams],
  )

  return (
    <div
      className={cn(
        'w-full h-10 max-w-lg gap-3 px-3 relative flex items-center rounded-lg border-border-card border focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20',
        className,
      )}
    >
      <FaSearch size={16} />
      <input
        type="text"
        onChange={handleOnChange}
        maxLength={MAX_CHARACTER_SEARCH}
        className="focus:outline-none"
        placeholder="Buscar por título y autor"
      />
    </div>
  )
}
