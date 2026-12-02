import { useJeu, usePreferences } from '../../contexte/contextes'
import { succes } from '../../data/succes'
import Modale from './Modale'

function LigneSucces({ item, debloque }) {
  const { t, tr } = usePreferences()
  const cache = item.type === 'secret' && !debloque

  return (
    <li className={`flex items-center gap-4 rounded-xl px-4 py-3 ${debloque ? 'bg-card' : 'border border-dashed border-ink/40'}`}>
      <span
        aria-hidden="true"
        className={`flex size-9 shrink-0 items-center justify-center rounded-full text-lg ${debloque ? 'bg-success text-cream' : 'bg-ink/10'}`}
      >
        {debloque ? '✓' : cache ? '?' : '·'}
      </span>
      <div className="flex-1">
        <p className="text-lg leading-tight">
          {cache ? '???' : tr(item.titre)}
          <span className="sr-only"> · {debloque ? '✓' : t('jeu.verrouille')}</span>
        </p>
        <p className="text-sm opacity-80">{cache ? tr(item.indice) : tr(item.description)}</p>
      </div>
      <span className="shrink-0 font-mono text-xs tracking-wider">+{item.xp}</span>
    </li>
  )
}

/* Liste de tous les succès, groupés par type. */
function PanneauSucces() {
  const { panneauOuvert, setPanneauOuvert, debloques, stats, reinitialiser } = useJeu()
  const { t } = usePreferences()
  const groupes = ['principal', 'bonus', 'secret']

  return (
    <Modale ouverte={panneauOuvert} onFermer={() => setPanneauOuvert(false)} titreId="panneau-titre" className="max-w-xl">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-widest">
              {stats.nbDebloques}/{stats.nbTotal} · {stats.xp} {t('jeu.xp')}
            </p>
            <h2 id="panneau-titre" className="font-display text-5xl leading-none">
              {t('jeu.panneauTitre')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPanneauOuvert(false)}
            aria-label={t('jeu.fermer')}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink hover:bg-sage"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round">
              <path d="M4 4L16 16M16 4L4 16" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between font-mono text-xs uppercase tracking-widest">
            <span>{t('jeu.jauge')}</span>
            <span>{stats.pourcentage}%</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={stats.pourcentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={t('jeu.jauge')}
            className="h-2 overflow-hidden rounded-full bg-ink/15"
          >
            <div className="h-full rounded-full bg-success" style={{ width: `${stats.pourcentage}%` }}></div>
          </div>
          <p className="text-sm opacity-80">{t('jeu.panneauIntro')}</p>
        </div>

        {groupes.map((groupe) => (
          <section key={groupe} aria-labelledby={`groupe-${groupe}`} className="flex flex-col gap-2.5">
            <h3 id={`groupe-${groupe}`} className="border-t border-ink pt-3 font-mono text-xs uppercase tracking-widest">
              {t(`jeu.${groupe}`)}
            </h3>
            <ul className="flex flex-col gap-2">
              {succes
                .filter((item) => item.type === groupe)
                .map((item) => (
                  <LigneSucces key={item.id} item={item} debloque={debloques.includes(item.id)} />
                ))}
            </ul>
          </section>
        ))}

        <button
          type="button"
          onClick={reinitialiser}
          className="self-start text-sm underline underline-offset-4 hover:no-underline"
        >
          {t('jeu.reinitialiser')}
        </button>
      </div>
    </Modale>
  )
}

export default PanneauSucces
