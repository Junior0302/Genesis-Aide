import Link from "next/link";

const conditions = [
  {
    title: "Acces au site",
    text: "Genesis Aide est accessible pour presenter le programme d'accompagnement, les prestations envisagees et le formulaire de candidature associe.",
  },
  {
    title: "Candidature",
    text: "Le depot d'un dossier ne vaut pas acceptation automatique. Chaque candidature est etudiee individuellement par l'equipe Genesis Connect Studio.",
  },
  {
    title: "Paiement",
    text: "Aucun paiement direct n'est realise sur Genesis Aide. Si un projet est retenu, un lien de paiement peut etre envoye par e-mail apres validation du besoin et du perimetre de mission.",
  },
  {
    title: "Donnees transmises",
    text: "L'utilisateur s'engage a transmettre des informations exactes dans le formulaire. Les donnees sont utilisees uniquement pour l'etude et le suivi des candidatures.",
  },
  {
    title: "Responsabilite",
    text: "Genesis Connect Studio ne garantit pas l'acceptation d'une candidature. L'utilisateur reste responsable des informations communiquees et de l'usage qu'il fait du site.",
  },
];

export default function ConditionsPage() {
  return (
    <main>
      <div className="shell">
        <header className="nav">
          <div className="logo">Genesis Aide</div>
          <div className="nav-links">
            <Link href="/">Accueil</Link>
            <span>Conditions d&apos;utilisation</span>
          </div>
        </header>

        <section className="hero">
          <p className="eyebrow">Cadre d&apos;utilisation</p>
          <h1>Conditions generales d&apos;utilisation.</h1>
          <p>
            Ces conditions encadrent l&apos;acces au site Genesis Aide, l&apos;usage du
            formulaire de candidature et la relation prealable a tout
            accompagnement.
          </p>
        </section>

        <section className="grid">
          {conditions.map((condition) => (
            <article key={condition.title} className="card">
              <p className="eyebrow">Condition</p>
              <h2>{condition.title}</h2>
              <p>{condition.text}</p>
            </article>
          ))}
        </section>

        <p className="footer-copy">
          En poursuivant la navigation sur Genesis Aide, l&apos;utilisateur accepte
          le cadre general d&apos;utilisation du site et les regles du programme de
          candidature.
        </p>
        <div className="footer-links">
          <Link href="/">Retour a l&apos;accueil</Link>
          <Link href="/mentions-legales">Mentions legales</Link>
        </div>
      </div>
    </main>
  );
}
