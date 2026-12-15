import { useCallback } from 'react'
import { useNavigate } from 'react-router'
import { CATALOG_PATH, LOGIN_PATH, PROFILE_PATH } from '../constants/paths'

export const useCommonPaths = () => {
  const navigate = useNavigate()

  const goToHome = useCallback(() => navigate('/'), [navigate])
  const goToCatalog = useCallback(() => navigate(CATALOG_PATH), [navigate])
  const goToLogin = useCallback(() => navigate(LOGIN_PATH), [navigate])
  const goToProfile = useCallback(() => navigate(PROFILE_PATH), [navigate])

  return { goToHome, goToCatalog, goToLogin, goToProfile }
}
