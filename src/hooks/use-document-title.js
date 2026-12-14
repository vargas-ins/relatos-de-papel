import { useEffect } from 'react'

const APP_NAME = 'Relatos de Papel'

// Actualiza el título de la pestaña y restaura el anterior al salir de la vista.
export const useDocumentTitle = (title) => {
  useEffect(() => {
    const previous = document.title
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME

    return () => {
      document.title = previous
    }
  }, [title])
}
