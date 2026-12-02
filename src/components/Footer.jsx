import { usePreferences } from '../contexte/contextes'

function Footer() {
  const { t } = usePreferences()

  return (
    <footer className="border-t border-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 md:gap-3">
        <div className="flex justify-center font-mono text-xs uppercase tracking-widest md:justify-between">
          <p>
            © 2026 Lucile Ober<span className="md:hidden"> · v2026.12</span>
          </p>
          <p className="hidden md:block">Build v2026.12 · React + Tailwind</p>
        </div>
        <p className="text-center text-sm md:text-left">{t('footer.credits')}</p>
      </div>
    </footer>
  )
}

export default Footer
