import { useState } from 'react'
import { useJeu, usePreferences } from '../contexte/contextes'

const FORMSPREE_URL = 'https://formspree.io/f/xaeenqyn'

function FormulaireContact() {
  const [statut, setStatut] = useState('attente')
  const [ticket, setTicket] = useState(null)
  const { t, langue } = usePreferences()
  const { debloquer } = useJeu()

  async function envoyer(event) {
    event.preventDefault()
    setStatut('envoi')
    const donnees = new FormData(event.target)
    donnees.append('langue', langue)
    try {
      const reponse = await fetch(FORMSPREE_URL, {
        method: 'POST',
        body: donnees,
        headers: { Accept: 'application/json' },
      })
      if (!reponse.ok) throw new Error()
      setTicket({ nom: donnees.get('nom'), type: donnees.get('type') })
      setStatut('cree')
      debloquer('ticket')
    } catch {
      setStatut('erreur')
    }
  }

  return (
    <div aria-live="polite">
      {statut === 'cree' ? (
        <div className="flex flex-col gap-5 rounded-card bg-card p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest">
            <span>{t('formulaire.cree')}</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink px-3 py-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-progress"></span>
              {t('formulaire.attente')}
            </span>
          </div>
          <h3 className="font-display text-4xl">{t('formulaire.merci')}</h3>
          <p className="text-lg">{t('formulaire.reponse')}</p>
          <dl className="border-t border-ink">
            <div className="flex justify-between gap-4 border-b border-ink py-3">
              <dt className="font-mono text-xs uppercase tracking-widest">{t('formulaire.type')}</dt>
              <dd className="text-lg">{ticket.type}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-ink py-3">
              <dt className="font-mono text-xs uppercase tracking-widest">{t('formulaire.de')}</dt>
              <dd className="text-lg">{ticket.nom}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-ink py-3">
              <dt className="font-mono text-xs uppercase tracking-widest">{t('formulaire.delai')}</dt>
              <dd className="text-lg">{t('formulaire.sous48')}</dd>
            </div>
          </dl>
          <button type="button" onClick={() => setStatut('attente')} className="inline-flex min-h-12 items-center self-start rounded-full border border-ink px-6 hover:bg-sage">
            {t('formulaire.autre')}
          </button>
        </div>
      ) : (
        <form onSubmit={envoyer} className="flex flex-col gap-5 rounded-card bg-card p-6 md:p-8">
          <div className="flex justify-between font-mono text-xs uppercase tracking-widest">
            <span>{t('formulaire.nouveau')}</span>
            <span aria-hidden="true">#TCK-0001</span>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="nom" className="text-sm">{t('formulaire.nom')}</label>
            <input id="nom" name="nom" type="text" required autoComplete="name" placeholder={t('formulaire.nomPh')} className="min-h-12 rounded-xl border border-muted bg-card px-4 text-lg placeholder:text-ink/70" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm">{t('formulaire.email')}</label>
            <input id="email" name="email" type="email" required autoComplete="email" placeholder={t('formulaire.emailPh')} className="min-h-12 rounded-xl border border-muted bg-card px-4 text-lg placeholder:text-ink/70" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="type" className="text-sm">{t('formulaire.type')}</label>
            <select id="type" name="type" className="min-h-12 rounded-xl border border-muted bg-card px-4 text-lg">
              {t('formulaire.types').map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm">{t('formulaire.message')}</label>
            <textarea id="message" name="message" required rows="5" placeholder={t('formulaire.messagePh')} className="rounded-xl border border-muted bg-card px-4 py-3 text-lg placeholder:text-ink/70"></textarea>
          </div>

          {statut === 'erreur' && (
            <p className="text-error">{t('formulaire.erreur')}</p>
          )}

          <button type="submit" disabled={statut === 'envoi'} className="mt-2 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-ink px-6 text-cream hover:bg-ink/85 disabled:opacity-60">
            {statut === 'envoi' ? t('formulaire.envoi') : <>{t('formulaire.creer')} <span aria-hidden="true">→</span></>}
          </button>
        </form>
      )}
    </div>
  )
}

export default FormulaireContact
