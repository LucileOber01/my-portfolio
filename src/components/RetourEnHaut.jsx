import { useEffect } from 'react'
import { useLocation } from 'react-router'

/* Chaque changement de page repart du haut, sauf si un lien vise une section précise. */
function RetourEnHaut() {
  const { pathname, state } = useLocation()
  const section = state?.section

  useEffect(() => {
    if (!section) window.scrollTo(0, 0)
  }, [pathname, section])

  return null
}

export default RetourEnHaut
