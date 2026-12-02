import { useJeu, usePreferences } from '../../contexte/contextes'

/* Jauge d'exploration affichée dans la navigation : ouvre le panneau des succès. */
function JaugeXp({ className = '' }) {
  const { stats, setPanneauOuvert } = useJeu()
  const { t } = usePreferences()

  return (
    <button
      type="button"
      onClick={() => setPanneauOuvert(true)}
      aria-label={`${t('jeu.xp')} ${stats.pourcentage}% · ${t('jeu.ouvrirPanneau')} (${stats.nbDebloques}/${stats.nbTotal})`}
      className={`group flex min-h-11 items-center gap-3 rounded-full border border-ink px-4 font-mono text-xs uppercase tracking-widest hover:bg-sage ${className}`}
    >
      <span aria-hidden="true">{t('jeu.xp')}</span>
      <span aria-hidden="true" className="h-1.5 w-8 overflow-hidden rounded-full bg-ink/15 sm:w-14 md:w-20">
        <span
          className="block h-full rounded-full bg-success transition-[width] duration-700 ease-out motion-reduce:transition-none"
          style={{ width: `${stats.pourcentage}%` }}
        ></span>
      </span>
      <span aria-hidden="true">{stats.pourcentage}%</span>
    </button>
  )
}

export default JaugeXp
