import { useCallback } from 'react'
import { useNavigate } from 'react-router'
import { CATALOG_PATH, LOGIN_PATH } from '../constants/paths'

export const useCommonPaths = () => {
  const navigate = useNavigate()

  const goToCatalog = useCallback(() => navigate(CATALOG_PATH), [navigate])
  const goToLogin = useCallback(() => navigate(LOGIN_PATH), [navigate])

  return { goToCatalog, goToLogin }
}
