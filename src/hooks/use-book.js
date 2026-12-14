import { useEffect, useState } from 'react'
import { fetchBookById } from '../mocks/book-api'

export const BOOK_STATUS = {
  loading: 'loading',
  success: 'success',
  notFound: 'not-found',
  error: 'error',
}

const INITIAL_STATE = { status: BOOK_STATUS.loading, book: null }

// Custom hook: obtiene el detalle de un libro a partir del id de la URL.
// Centraliza los estados de carga, éxito, no encontrado y error para que la vista solo pinte.
export const useBook = (id) => {
  const [state, setState] = useState(INITIAL_STATE)
  const [currentId, setCurrentId] = useState(id)

  // Al navegar a otro libro se vuelve al estado de carga sin esperar al efecto.
  if (id !== currentId) {
    setCurrentId(id)
    setState(INITIAL_STATE)
  }

  useEffect(() => {
    let ignore = false

    fetchBookById(id)
      .then((book) => {
        if (ignore) return
        setState(
          book
            ? { status: BOOK_STATUS.success, book }
            : { ...INITIAL_STATE, status: BOOK_STATUS.notFound },
        )
      })
      .catch(() => {
        if (!ignore) setState({ ...INITIAL_STATE, status: BOOK_STATUS.error })
      })

    // Evita pintar la respuesta de un libro anterior si el usuario navega rápido.
    return () => {
      ignore = true
    }
  }, [id])

  return state
}
