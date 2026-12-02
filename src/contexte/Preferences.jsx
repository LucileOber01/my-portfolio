import { useEffect, useState } from 'react'
import { PreferencesContext, ecrireStockage, lireStockage } from './contextes'

function themeInitial() {
  const enregistre = lireStockage('portfolio-theme', null)
  if (enregistre) return enregistre
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/* Un lien ?lang=en ouvre directement la version anglaise (pratique à envoyer). */
function langueInitiale() {
  const demandee = new URLSearchParams(window.location.search).get('lang')
  if (demandee === 'fr' || demandee === 'en') return demandee
  return lireStockage('portfolio-langue', 'fr')
}

function Preferences({ children }) {
  const [langue, setLangueEtat] = useState(langueInitiale)
  const [theme, setThemeEtat] = useState(themeInitial)

  useEffect(() => {
    document.documentElement.lang = langue
  }, [langue])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function setLangue(nouvelle) {
    setLangueEtat(nouvelle)
    ecrireStockage('portfolio-langue', nouvelle)
  }

  function setTheme(nouveau) {
    setThemeEtat(nouveau)
    ecrireStockage('portfolio-theme', nouveau)
  }

  return (
    <PreferencesContext.Provider value={{ langue, setLangue, theme, setTheme }}>
      {children}
    </PreferencesContext.Provider>
  )
}

export default Preferences
