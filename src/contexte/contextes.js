import { createContext, useContext } from 'react'
import { textes } from '../i18n/textes'

export const PreferencesContext = createContext(null)
export const JeuContext = createContext(null)

/* Lecture et écriture protégées : le stockage peut être bloqué (navigation privée…). */
export function lireStockage(cle, defaut) {
  try {
    const valeur = localStorage.getItem(cle)
    return valeur === null ? defaut : JSON.parse(valeur)
  } catch {
    return defaut
  }
}

export function ecrireStockage(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur))
  } catch {
    /* Le site fonctionne sans stockage, la progression n'est simplement pas gardée. */
  }
}

/* Langue, thème et traduction. */
export function usePreferences() {
  const contexte = useContext(PreferencesContext)
  const { langue } = contexte
  const t = (cle) => cle.split('.').reduce((objet, partie) => objet?.[partie], textes[langue]) ?? cle
  const tr = (valeur) => (valeur && typeof valeur === 'object' && !Array.isArray(valeur) ? valeur[langue] : valeur)
  return { ...contexte, t, tr }
}

export function useJeu() {
  return useContext(JeuContext)
}
