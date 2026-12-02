import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import EnTeteSection from "../components/EnTeteSection";
import ColonneBacklog from "../components/ColonneBacklog";
import { savoirFaire, savoirs, enCours } from "../data/competences";
import { roadmap } from "../data/roadmap";
import { ia } from "../data/ia";
import FormulaireContact from "../components/FormulaireContact";
import photo from "../assets/lucile-ober.webp";
import RondDecoratif from "../components/RondDecoratif";
import Apparition from "../components/Apparition";
import { useJeu, usePreferences } from "../contexte/contextes";

function Accueil() {
  const location = useLocation();
  const { t, tr } = usePreferences();
  const { debloquer } = useJeu();
  const clics = useRef(0);
  const [secousse, setSecousse] = useState(0);

  useEffect(() => {
    if (location.state?.section) {
      document
        .getElementById(location.state.section)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  // Easter egg : cliquer 5 fois sur la photo.
  function cliquerPhoto() {
    clics.current += 1;
    setSecousse((valeur) => valeur + 1);
    if (clics.current >= 5) debloquer("photo");
  }

  const cv = `${import.meta.env.BASE_URL}cv-lucile-ober.pdf`;

  return (
    <>
      <title>{t("meta.titreAccueil")}</title>
      <div className="relative overflow-hidden">
        <RondDecoratif
          pivot="origin-right"
          className="-top-10 -right-[150px] size-75 bg-peach md:-top-30 md:-right-50 md:size-130"
        />
        <RondDecoratif
          pivot="origin-left"
          sens={-1}
          className="-bottom-44 -left-[150px] hidden size-90 bg-sage md:block"
        />
        <section
          aria-labelledby="hero-titre"
          className="relative mx-auto max-w-7xl px-6 pt-5 pb-16"
        >
          <h1 id="hero-titre" className="sr-only">
            {t("hero.titre")}
          </h1>
          <div className="flex justify-between gap-4 border-b border-ink/35 pb-5 font-mono text-xs uppercase tracking-widest">
            <p>{t("hero.brief")}</p>
            <p className="hidden md:block">{t("hero.build")}</p>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-6 md:gap-10">
            <span
              aria-hidden="true"
              className="font-display text-[128px] leading-[0.82] md:text-[260px]"
            >
              Lucile
            </span>
            <img
              key={secousse}
              src={photo}
              alt={t("hero.photo")}
              width="200"
              height="200"
              onClick={cliquerPhoto}
              className={`size-20 rounded-full border-4 border-card object-cover md:size-50 ${secousse ? "anim-secousse" : ""}`}
            />
          </div>
          <div className="flex flex-wrap items-end gap-6 md:gap-10">
            <span
              aria-hidden="true"
              className="font-display text-[128px] leading-[0.82] text-transparent [-webkit-text-stroke:2px_var(--color-ink)] md:text-[260px]"
            >
              Ober
            </span>
            <div className="flex flex-col gap-3 pb-4">
              <p className="font-mono text-xs uppercase tracking-widest">
                {t("hero.role")}
              </p>
              <p className="font-display text-4xl md:text-5xl">
                {t("hero.accroche")}
              </p>
              <div className="mt-2 flex flex-wrap gap-3">
                <Link
                  to="/projets"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-cream hover:bg-ink/85"
                >
                  {t("hero.voir")} <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/"
                  state={{ section: "contact" }}
                  className="inline-flex min-h-12 items-center rounded-full border border-ink px-6 hover:bg-sage"
                >
                  {t("hero.ticket")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section aria-labelledby="apropos-titre" className="border-t border-ink">
        <Apparition succes="apropos">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-18">
            <EnTeteSection code="US-01" nom={t("apropos.nom")} info={t("apropos.info")} />
            <h2 id="apropos-titre" className="font-display text-5xl md:text-7xl">
              {t("apropos.titre")}
            </h2>
            <div className="grid gap-6 md:grid-cols-12">
              <blockquote className="rounded-card bg-sage p-6 text-xl leading-snug md:col-span-7 md:p-10 md:text-[28px]">
                <p className="mb-4 font-mono text-xs uppercase tracking-widest">
                  {t("apropos.story")}
                </p>
                <p>
                  {t("apropos.enTantQue")} <strong>{t("apropos.recruteur")}</strong>
                  {t("apropos.cherche")} <strong>{t("apropos.cadrer")}</strong>
                  {t("apropos.et")} <strong>{t("apropos.construire")}</strong>
                  {t("apropos.afin")} <strong>{t("apropos.transfo")}</strong>
                  {t("apropos.fin")}
                </p>
              </blockquote>
              <div className="flex flex-col gap-5 md:col-span-5">
                <p className="text-lg leading-relaxed">{t("apropos.texte")}</p>
                <h3 className="border-t border-ink/35 pt-3 font-mono text-xs uppercase tracking-widest">
                  {t("apropos.criteres")}
                </h3>
                <ul className="flex flex-col gap-2.5 text-lg">
                  {["c1", "c2", "c3", "c4"].map((cle, index) => (
                    <li key={cle}>
                      <span aria-hidden="true" className="mr-3 font-mono">
                        {index < 3 ? "[x]" : "[ ]"}
                      </span>
                      {t(`apropos.${cle}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Apparition>
      </section>

      <section
        aria-labelledby="competences-titre"
        className="border-t border-ink"
      >
        <Apparition succes="competences">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-18">
            <EnTeteSection
              code="US-02"
              nom={t("competences.nom")}
              info={`${savoirFaire.length + savoirs.length + enCours.length} ${t("competences.info")}`}
            />
            <h2
              id="competences-titre"
              className="font-display text-5xl md:text-7xl"
            >
              {t("competences.titre")}
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <ColonneBacklog
                titre={t("competences.savoirFaire")}
                items={savoirFaire}
                fond="bg-peach"
              />
              <ColonneBacklog titre={t("competences.savoirs")} items={savoirs} fond="bg-sage" />
            </div>
            <div className="flex flex-col gap-4 rounded-card border border-dashed border-ink p-4 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-mono text-xs uppercase tracking-widest">
                  {t("competences.enCours")}
                </h3>
                <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 font-mono text-xs uppercase tracking-wider">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-progress"
                  ></span>
                  {t("competences.badgeEnCours")}
                </span>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {enCours.map((item) => (
                  <li
                    key={item.code}
                    className="rounded-full bg-card px-4 py-2.5"
                  >
                    <span className="font-mono text-xs tracking-wider">
                      {item.code}
                    </span>{" "}
                    · {tr(item.label)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Apparition>
      </section>

      <section aria-labelledby="ia-titre" className="border-t border-ink">
        <Apparition succes="ia">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-18">
            <EnTeteSection code="US-03" nom={t("ia.nom")} info={t("ia.info")} />
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 id="ia-titre" className="font-display text-5xl md:text-7xl">
                {t("ia.titre")}
              </h2>
              <p className="max-w-md text-lg leading-snug">{t("ia.intro")}</p>
            </div>
            <ul className="grid gap-6 md:grid-cols-3">
              {ia.map((item) => (
                <li
                  key={item.code}
                  className={`flex flex-col gap-4 rounded-card p-7 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgb(48_63_60/0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${item.fond}`}
                >
                  <span className="font-mono text-xs uppercase tracking-widest">
                    {item.code}
                  </span>
                  <h3 className="font-display text-[40px] leading-none">
                    {tr(item.titre)}
                  </h3>
                  <p className="text-lg leading-snug">{tr(item.texte)}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 border-t border-current pt-4">
                    {item.outils.map((outil) => (
                      <li
                        key={tr(outil)}
                        className="rounded-full border border-current px-3 py-1.5 font-mono text-xs uppercase tracking-wider"
                      >
                        {tr(outil)}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </Apparition>
      </section>

      <section aria-labelledby="roadmap-titre" className="border-t border-ink">
        <Apparition succes="roadmap">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-18">
            <EnTeteSection
              code="US-04"
              nom={t("roadmap.nom")}
              info={t("roadmap.info")}
            />
            <h2 id="roadmap-titre" className="font-display text-5xl md:text-7xl">
              {t("roadmap.titre")}
            </h2>
            <ol className="grid gap-6 md:grid-cols-3">
              {roadmap.map((etape) => (
                <li
                  key={etape.phase}
                  className={`flex flex-col gap-4 rounded-card p-7 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgb(48_63_60/0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${etape.fond}`}
                >
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
                    <span>{etape.phase}</span>
                    <span className="rounded-full border border-ink px-3 py-1.5">
                      {etape.date}
                    </span>
                  </div>
                  <h3 className="font-display text-[40px] leading-none">
                    {tr(etape.titre)}
                  </h3>
                  <p className="text-lg leading-snug">{tr(etape.texte)}</p>
                  <p className="mt-auto border-t border-ink pt-4 font-mono text-xs uppercase tracking-widest">
                    {t("roadmap.statut")} : {tr(etape.statut)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Apparition>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-titre"
        className="border-t border-ink"
      >
        <Apparition succes="contact">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-18">
            <EnTeteSection code="US-05" nom={t("contact.nom")} info={t("contact.info")} />
            <div className="grid gap-12 md:grid-cols-2 md:gap-24">
              <div className="flex flex-col gap-6">
                <h2
                  id="contact-titre"
                  className="font-display text-5xl md:text-7xl"
                >
                  {t("contact.titre")}
                </h2>
                <p className="text-lg">{t("contact.intro")}</p>
                <ul className="border-t border-ink">
                  <li className="flex items-center justify-between gap-4 border-b border-ink py-4">
                    <span className="font-mono text-xs uppercase tracking-widest">
                      {t("contact.email")}
                    </span>
                    <a
                      href="mailto:lucile.ober@pm.me"
                      className="text-lg underline underline-offset-4 hover:no-underline"
                    >
                      lucile.ober@pm.me
                    </a>
                  </li>
                  <li className="flex items-center justify-between gap-4 border-b border-ink py-4">
                    <span className="font-mono text-xs uppercase tracking-widest">
                      LinkedIn
                    </span>
                    <a
                      href="https://www.linkedin.com/in/lucile-ober-508067445"
                      className="text-lg underline underline-offset-4 hover:no-underline"
                    >
                      {t("contact.profil")}
                    </a>
                  </li>
                  <li className="flex items-center justify-between gap-4 border-b border-ink py-4">
                    <span className="font-mono text-xs uppercase tracking-widest">
                      GitHub
                    </span>
                    <a
                      href="https://github.com/LucileOber01"
                      onClick={() => debloquer("code-source")}
                      className="text-lg underline underline-offset-4 hover:no-underline"
                    >
                      LucileOber01
                    </a>
                  </li>
                  <li className="flex items-center justify-between gap-4 border-b border-ink py-4">
                    <span className="font-mono text-xs uppercase tracking-widest">
                      {t("contact.cv")}
                    </span>
                    <a
                      href={cv}
                      download
                      onClick={() => debloquer("cv")}
                      className="text-lg underline underline-offset-4 hover:no-underline"
                    >
                      {t("contact.telecharger")}
                    </a>
                  </li>
                </ul>
              </div>
              <FormulaireContact />
            </div>
          </div>
        </Apparition>
      </section>
    </>
  );
}

export default Accueil;
