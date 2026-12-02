import { useNavigate } from 'react-router'
import { useJeu, usePreferences } from '../../contexte/contextes'
import { succes } from '../../data/succes'
import Modale from './Modale'

/* Écran affiché une seule fois, quand la quête principale est terminée. */
function FinDeQuete() {
  const { finOuverte, setFinOuverte, debloques, debloquer } = useJeu()
  const { t } = usePreferences()
  const navigate = useNavigate()
  const secretsRestants = succes.filter((s) => s.type === 'secret' && !debloques.includes(s.id)).length

  function fermer() {
    setFinOuverte(false)
  }

  function allerAuContact() {
    fermer()
    navigate('/', { state: { section: 'contact', cle: Date.now() } })
  }

  return (
    <Modale ouverte={finOuverte} onFermer={fermer} titreId="fin-titre" className="max-w-lg">
      <div className="flex flex-col gap-5 p-6 md:p-10">
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-ink px-3 py-1.5 font-mono text-xs uppercase tracking-widest">
          <span aria-hidden="true" className="size-2 rounded-full bg-success"></span>
          {t('jeu.finEtiquette')}
        </p>
        <h2 id="fin-titre" className="font-display text-6xl leading-[0.9]">
          {t('jeu.finTitre')}
        </h2>
        <p className="text-lg leading-snug">{t('jeu.finTexte')}</p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={allerAuContact}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-cream hover:bg-ink/85"
          >
            {t('jeu.finTicket')} <span aria-hidden="true">→</span>
          </button>
          <a
            href={`${import.meta.env.BASE_URL}cv-lucile-ober.pdf`}
            download
            onClick={() => debloquer('cv')}
            className="inline-flex min-h-12 items-center rounded-full border border-ink px-6 hover:bg-sage"
          >
            {t('jeu.finCv')}
          </a>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink pt-4">
          {secretsRestants > 0 && (
            <p className="font-mono text-xs uppercase tracking-widest">
              {secretsRestants} {t('jeu.finSecrets')}
            </p>
          )}
          <button type="button" onClick={fermer} className="text-sm underline underline-offset-4 hover:no-underline">
            {t('jeu.finContinuer')}
          </button>
        </div>
      </div>
    </Modale>
  )
}

export default FinDeQuete
