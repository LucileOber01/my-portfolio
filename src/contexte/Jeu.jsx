import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { JeuContext, PreferencesContext, ecrireStockage, lireStockage } from './contextes'
import { succes, idsPrincipaux } from '../data/succes'

const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a']

const MESSAGE_CONSOLE = {
  fr: 'Bonjour, collègue développeur·se ! Une commande vous attend : tapez recruter()',
  en: 'Hello, fellow developer! A command is waiting for you: type recruter()',
}

const REPONSE_CONSOLE = {
  fr: 'Succès secret débloqué. Pour la suite : lucile.ober@pm.me',
  en: 'Secret achievement unlocked. What comes next: lucile.ober@pm.me',
}

function Jeu({ children }) {
  const { langue } = useContext(PreferencesContext)
  const [debloques, setDebloques] = useState(() => lireStockage('portfolio-succes', []))
  const [releasesVues, setReleasesVues] = useState(() => lireStockage('portfolio-releases', []))
  const [toasts, setToasts] = useState([])
  const [panneauOuvert, setPanneauOuvert] = useState(false)
  const [finOuverte, setFinOuverte] = useState(false)

  // Les refs servent de source de vérité immédiate pour ne jamais débloquer deux fois.
  const debloquesRef = useRef(debloques)
  const releasesRef = useRef(releasesVues)
  const finVueRef = useRef(lireStockage('portfolio-fin', false))

  const debloquer = useCallback((id) => {
    if (debloquesRef.current.includes(id)) return
    const suivant = [...debloquesRef.current, id]
    debloquesRef.current = suivant
    ecrireStockage('portfolio-succes', suivant)
    setDebloques(suivant)
    setToasts((liste) => [...liste, { id, cle: `${id}-${Date.now()}` }])

    const queteFinie = idsPrincipaux.every((principal) => suivant.includes(principal))
    if (queteFinie && !finVueRef.current) {
      finVueRef.current = true
      ecrireStockage('portfolio-fin', true)
      setTimeout(() => setFinOuverte(true), 1400)
    }
  }, [])

  const marquerRelease = useCallback(
    (code, total) => {
      if (releasesRef.current.includes(code)) return
      const suivant = [...releasesRef.current, code]
      releasesRef.current = suivant
      ecrireStockage('portfolio-releases', suivant)
      setReleasesVues(suivant)
      if (suivant.length >= total) debloquer('releases')
    },
    [debloquer],
  )

  const fermerToast = useCallback((cle) => {
    setToasts((liste) => liste.filter((toast) => toast.cle !== cle))
  }, [])

  function reinitialiser() {
    debloquesRef.current = []
    releasesRef.current = []
    finVueRef.current = false
    ecrireStockage('portfolio-succes', [])
    ecrireStockage('portfolio-releases', [])
    ecrireStockage('portfolio-fin', false)
    setDebloques([])
    setReleasesVues([])
    setToasts([])
  }

  // Premier succès, un instant après l'arrivée : il fait découvrir la couche de jeu.
  useEffect(() => {
    const minuteur = setTimeout(() => debloquer('arrivee'), 1200)
    return () => clearTimeout(minuteur)
  }, [debloquer])

  // Easter egg : code Konami.
  useEffect(() => {
    let position = 0
    function touche(event) {
      if (event.target.closest?.('input, textarea, select')) return
      const attendue = KONAMI[position]
      position = event.key.toLowerCase() === attendue ? position + 1 : event.key.toLowerCase() === KONAMI[0] ? 1 : 0
      if (position === KONAMI.length) {
        position = 0
        debloquer('konami')
      }
    }
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  }, [debloquer])

  // Easter egg : commande cachée dans la console du navigateur.
  useEffect(() => {
    window.recruter = () => {
      debloquer('console')
      return REPONSE_CONSOLE[langue]
    }
    console.info(`%c${MESSAGE_CONSOLE[langue]}`, 'font: 14px monospace; padding: 4px 0;')
    return () => {
      delete window.recruter
    }
  }, [debloquer, langue])

  const stats = useMemo(() => {
    const principaux = succes.filter((s) => s.type === 'principal')
    const xpPrincipalTotal = principaux.reduce((somme, s) => somme + s.xp, 0)
    const xpPrincipal = principaux.filter((s) => debloques.includes(s.id)).reduce((somme, s) => somme + s.xp, 0)
    const xp = succes.filter((s) => debloques.includes(s.id)).reduce((somme, s) => somme + s.xp, 0)
    return {
      xp,
      pourcentage: Math.round((xpPrincipal / xpPrincipalTotal) * 100),
      nbDebloques: debloques.length,
      nbTotal: succes.length,
    }
  }, [debloques])

  return (
    <JeuContext.Provider
      value={{
        debloques,
        debloquer,
        releasesVues,
        marquerRelease,
        toasts,
        fermerToast,
        panneauOuvert,
        setPanneauOuvert,
        finOuverte,
        setFinOuverte,
        reinitialiser,
        stats,
      }}
    >
      {children}
    </JeuContext.Provider>
  )
}

export default Jeu
