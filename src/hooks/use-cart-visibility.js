import { matchPath, useLocation } from 'react-router'
import { BOOK_PATH, CATALOG_PATH } from '../constants/paths'

const CART_VISIBLE_PATHS = [CATALOG_PATH, BOOK_PATH]

export const useCartVisibility = () => {
  const { pathname } = useLocation()

  return CART_VISIBLE_PATHS.some(
    (path) => matchPath({ path, end: true }, pathname) !== null,
  )
}
