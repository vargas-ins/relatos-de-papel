import { useState } from 'react'
import { BOOK_LIST } from '../mocks/book-list'

const DEFAULT_PAGE_SIZE = 10

export function useBookList() {
  const [loading, setLoading] = useState(false)
  const [pageMetadata, setPageMetadata] = useState({
    currentPage: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    data: BOOK_LIST.slice(0, DEFAULT_PAGE_SIZE),
    totalPages: Math.ceil(BOOK_LIST.length / DEFAULT_PAGE_SIZE),
  })

  const getMoreBooks = () => {
    const newPage = pageMetadata.currentPage + 1
    if (newPage > pageMetadata.totalPages) return

    setLoading(true)

    setPageMetadata((prev) => {
      const page = prev.currentPage + 1

      return {
        currentPage: page,
        pageSize: prev.pageSize,
        totalPages: prev.totalPages,
        data: BOOK_LIST.slice(0, page * DEFAULT_PAGE_SIZE),
      }
    })

    setLoading(false)
  }

  return {
    loading,
    getMoreBooks,
    books: pageMetadata.data,
    hasMore: pageMetadata.currentPage < pageMetadata.totalPages,
  }
}
