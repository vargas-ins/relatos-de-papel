import { buildBookDetails } from './book-details'
import { BOOK_LIST } from './book-list'

const LATENCY_MS = 350

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Simula la petición GET /books/:id que en la actividad 2 resolverá el back-end.
export const fetchBookById = async (id) => {
  await wait(LATENCY_MS)

  const book = BOOK_LIST.find((entry) => entry.id === id)
  return book ? buildBookDetails(book) : null
}
