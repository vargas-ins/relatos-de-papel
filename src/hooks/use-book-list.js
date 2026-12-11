import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { BOOK_LIST } from '../mocks/book-list'

const DEFAULT_PAGE_SIZE = 10
const MIN_SEARCH_LENGTH = 3

const filterBySearch = (search) => {
  const value = search.trim().toLowerCase()
  if (!value) return BOOK_LIST

  return BOOK_LIST.filter(
    (book) =>
      book.title.toLowerCase().includes(value) ||
      book.author.toLowerCase().includes(value),
  )
}

export function useBookList() {
  const [searchParams] = useSearchParams()
  const rawSearch = (searchParams.get('search') ?? '').trim()
  const query = rawSearch.length >= MIN_SEARCH_LENGTH ? rawSearch : ''

  const [page, setPage] = useState(1)
  const [prevQuery, setPrevQuery] = useState(query)

  if (query !== prevQuery) {
    setPage(1)
    setPrevQuery(query)
  }

  const results = useMemo(() => filterBySearch(query), [query])
  const totalPages = Math.ceil(results.length / DEFAULT_PAGE_SIZE)

  const getMoreBooks = () => setPage((p) => Math.min(p + 1, totalPages))

  return {
    getMoreBooks,
    hasMore: page < totalPages,
    coincidences: query ? results.length : null,
    books: results.slice(0, page * DEFAULT_PAGE_SIZE),
  }
}
