import { useEffect } from 'react'
import { useJeu, usePreferences } from '../../contexte/contextes'
import { succes } from '../../data/succes'

function Toast({ toast, onFermer }) {
  const { t, tr } = usePreferences()
  const item = succes.find((s) => s.id === toast.id)

  useEffect(() => {
    const minuteur = setTimeout(() => onFermer(toast.cle), 4500)
    return () => clearTimeout(minuteur)
  }, [toast.cle, onFermer])

  return (
    <li className="anim-toast pointer-events-auto flex items-center gap-4 rounded-2xl bg-ink p-4 pr-3 text-cream shadow-xl">
      <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream/15 text-xl">
        {item.type === 'secret' ? '✦' : '★'}
      </span>
      <div className="flex-1">
        <p className="font-mono text-[11px] uppercase tracking-widest opacity-80">
          {t('jeu.succesDebloque')} · +{item.xp} {t('jeu.xp')}
        </p>
        <p className="font-display text-2xl leading-tight">{tr(item.titre)}</p>
      </div>
      <button
        type="button"
        onClick={() => onFermer(toast.cle)}
        aria-label={t('jeu.fermer')}
        className="flex size-9 shrink-0 items-center justify-center rounded-full hover:bg-cream/15"
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 4L16 16M16 4L4 16" />
        </svg>
      </button>
    </li>
  )
}

/* Pile de notifications « Succès débloqué », annoncées aux lecteurs d'écran. */
function Toasts() {
  const { toasts, fermerToast } = useJeu()

  return (
    <ul
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 left-4 z-40 flex flex-col items-stretch gap-3 sm:left-auto sm:w-90"
    >
      {toasts.slice(-3).map((toast) => (
        <Toast key={toast.cle} toast={toast} onFermer={fermerToast} />
      ))}
    </ul>
  )
}

export default Toasts
