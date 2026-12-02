import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useJeu, usePreferences } from '../contexte/contextes'
import JaugeXp from './jeu/JaugeXp'

function lienClasses({ isActive }) {
  return 'rounded-full px-4 py-2.5 font-mono text-xs uppercase tracking-widest ' + (isActive ? 'bg-ink text-cream' : 'text-ink hover:bg-sage')
}

function lienMobileClasses({ isActive }) {
  return 'flex min-h-12 items-center rounded-full px-5 font-mono text-xs uppercase tracking-widest ' + (isActive ? 'bg-ink text-cream' : 'text-ink hover:bg-sage')
}

const boutonRond = 'flex size-11 shrink-0 items-center justify-center rounded-full border border-ink font-mono text-xs uppercase hover:bg-sage'

/* Boutons de langue et de thème, partagés entre ordinateur et mobile. */
function Reglages() {
  const { langue, setLangue, theme, setTheme, t } = usePreferences()
  const { debloquer } = useJeu()
  const sombre = theme === 'dark'

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        lang={langue === 'fr' ? 'en' : 'fr'}
        onClick={() => {
          setLangue(langue === 'fr' ? 'en' : 'fr')
          debloquer('bilingue')
        }}
        aria-label={`${langue === 'fr' ? 'EN' : 'FR'} · ${t('nav.langue')}`}
        className={boutonRond}
      >
        <span aria-hidden="true">{langue === 'fr' ? 'EN' : 'FR'}</span>
      </button>
      <button
        type="button"
        onClick={() => {
          setTheme(sombre ? 'light' : 'dark')
          debloquer('nuit')
        }}
        aria-label={sombre ? t('nav.themeClair') : t('nav.themeSombre')}
        className={boutonRond}
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round">
          {sombre ? (
            <>
              <circle cx="10" cy="10" r="3.5" />
              <path d="M10 1.5V3.5M10 16.5V18.5M1.5 10H3.5M16.5 10H18.5M4 4L5.4 5.4M14.6 14.6L16 16M4 16L5.4 14.6M14.6 5.4L16 4" />
            </>
          ) : (
            <path d="M16.5 12.2A7 7 0 0 1 7.8 3.5A7 7 0 1 0 16.5 12.2Z" />
          )}
        </svg>
      </button>
    </div>
  )
}

function Navbar() {
  const [menuOuvert, setMenuOuvert] = useState(false)
  const { t } = usePreferences()

  function fermerMenu() {
    setMenuOuvert(false)
  }

  return (
    <header className="border-b border-ink">
      <a
        href="#contenu"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('contenu').focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
      >
        {t('nav.evitement')}
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 md:px-6 md:py-3">
        <Link to="/" onClick={fermerMenu} className="flex items-baseline gap-3">
          <span className="whitespace-nowrap font-display text-3xl tracking-wide">LUCILE OBER</span>
          <span className="hidden font-mono text-xs uppercase tracking-widest 2xl:inline">{t('nav.board')}</span>
        </Link>

        <nav aria-label={t('nav.principale')} className="hidden md:block">
          <ul className="flex items-center gap-1">
            <li><NavLink to="/" end className={lienClasses}>{t('nav.accueil')}</NavLink></li>
            <li><NavLink to="/projets" className={lienClasses}>{t('nav.projets')}</NavLink></li>
            <li><Link to="/" state={{ section: 'contact' }} className={lienClasses({ isActive: false })}>{t('nav.ticket')}</Link></li>
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <p className="hidden items-center gap-2 rounded-full border border-ink px-4 py-2.5 font-mono text-xs uppercase tracking-widest 2xl:flex">
            <span aria-hidden="true" className="size-2 rounded-full bg-success"></span>
            {t('nav.ouverte')}
          </p>
          <JaugeXp />
          <Reglages />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <JaugeXp className="px-3" />
          <button
            type="button"
            onClick={() => setMenuOuvert(!menuOuvert)}
            aria-expanded={menuOuvert}
            aria-controls="menu-mobile"
            aria-label={menuOuvert ? t('nav.fermerMenu') : t('nav.ouvrirMenu')}
            className="flex size-11 items-center justify-center rounded-full border border-ink"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round">
              {menuOuvert ? <path d="M4 4L16 16M16 4L4 16" /> : <path d="M3 6H17M3 10H17M3 14H17" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOuvert && (
        <div id="menu-mobile" className="border-t border-ink px-4 pt-4 pb-6 md:hidden">
          <nav aria-label={t('nav.mobile')}>
            <ul className="flex flex-col gap-2">
              <li><NavLink to="/" end onClick={fermerMenu} className={lienMobileClasses}>{t('nav.accueil')}</NavLink></li>
              <li><NavLink to="/projets" onClick={fermerMenu} className={lienMobileClasses}>{t('nav.projets')}</NavLink></li>
              <li><Link to="/" state={{ section: 'contact' }} onClick={fermerMenu} className={lienMobileClasses({ isActive: false })}>{t('nav.ticket')}</Link></li>
            </ul>
          </nav>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 rounded-full border border-ink px-4 py-2 font-mono text-xs uppercase tracking-widest">
              <span aria-hidden="true" className="size-2 rounded-full bg-success"></span>
              {t('nav.ouverte')}
            </p>
            <Reglages />
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
