import { useEffect, useRef } from 'react'

/* Fenêtre modale native : focus piégé, fermeture avec Échap, fond assombri. */
function Modale({ ouverte, onFermer, titreId, className = '', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialogue = ref.current
    if (ouverte && !dialogue.open) dialogue.showModal()
    if (!ouverte && dialogue.open) dialogue.close()
  }, [ouverte])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titreId}
      onClose={onFermer}
      onClick={(event) => {
        if (event.target === ref.current) onFermer()
      }}
      className={`m-auto max-h-[90dvh] w-[calc(100%-32px)] overflow-y-auto rounded-card bg-cream text-ink shadow-2xl ${className}`}
    >
      {children}
    </dialog>
  )
}

export default Modale
