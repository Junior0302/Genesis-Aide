import Link from "next/link";
import ApplicationForm from "./ApplicationForm";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aide.genesisconnectstudio.com";

const ecosystemLinks = [
  { label: "Studio", href: process.env.NEXT_PUBLIC_MAIN_SITE_URL ?? "http://localhost:3000/fr" },
  { label: "Academy", href: process.env.NEXT_PUBLIC_GENESIS_ACADEMY_URL ?? "http://localhost:3001/" },
  { label: "Market", href: process.env.NEXT_PUBLIC_GENESIS_MARKET_URL ?? "http://localhost:3002/" },
];

const supportItems = [
  "Creation de site internet professionnel",
  "Creation d'identite visuelle",
  "Creation de logo",
  "Cartes de visite",
  "Referencement naturel SEO",
  "Creation de fiche Google Business",
  "Accompagnement digital",
  "Conseils pour lancer son activite",
  "Guides PDF personnalises",
  "Supports de formation",
  "Conseils visibilite locale",
  "Accompagnement a la communication",
];

const audience = [
  "Auto-entrepreneur",
  "Artisan",
  "Independent",
  "Commercant",
  "Porteur d'idee",
];

const paymentInfos = [
  "Nom et prenom du porteur de projet",
  "Nom de l'entreprise ou du projet",
  "Adresse e-mail et numero de telephone",
  "Ville et secteur d'activite",
  "Besoin retenu et perimetre d'accompagnement",
  "Coordonnees de facturation si necessaire",
];

const servicePacks = [
  {
    title: "Visibilite de lancement",
    text: "Pour poser une premiere presence claire avec logo, page de base, fiche Google Business ou supports simples.",
  },
  {
    title: "Cadre de communication",
    text: "Pour organiser le message, les priorites, la lisibilite de l'offre et les premiers outils de communication.",
  },
  {
    title: "Fondations digitales",
    text: "Pour structurer un projet serieux avec site, SEO local, supports et conseils adaptes au niveau reel du porteur.",
  },
];

const processSteps = [
  "Vous decrivez votre situation, vos besoins et vos objectifs via le formulaire.",
  "Notre equipe etudie votre dossier, votre motivation et la faisabilite de l'accompagnement.",
  "Si votre projet est retenu, nous vous envoyons un recap clair et un lien de paiement par e-mail.",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Genesis Connect • La Premiere Pierre",
  description:
    "Programme d'aide aux entrepreneurs francais pour construire les premieres fondations d'une presence digitale serieuse.",
  url: siteUrl,
  areaServed: "FR",
  email: "hello@genesisconnectstudio.com",
};

export default function HomePage() {
  return (
    <main>
      <div className="shell">
        <header className="nav">
          <div className="logo">Genesis Connect</div>
          <div className="nav-links">
            <span>La Premiere Pierre</span>
            {ecosystemLinks.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </header>

        <section className="hero hero-grid">
          <div className="stack">
            <p className="eyebrow">Genesis Connect • La Premiere Pierre</p>
            <h1>Le programme d&apos;aide aux entrepreneurs francais.</h1>
            <p>
              Derriere chaque entreprise, il y a une histoire. Un projet qui
              commence souvent dans une chambre, un garage, un salon ou autour
              d&apos;une simple idee griffonnee sur une feuille.
            </p>
            <p>
              Ce site garde l&apos;ADN Genesis dans les couleurs et la typographie,
              mais avec une base blanche, plus apaisante et plus humaine, pour
              faire ressentir l&apos;accompagnement plutot que l&apos;univers studio.
            </p>
            <div className="actions">
              <a className="button button-primary" href="#programme">
                Decouvrir le programme
              </a>
              <a className="button" href="#candidature">
                Candidater
              </a>
            </div>
          </div>
          <aside className="hero-card">
            <p className="eyebrow">Ce qui est traite ici</p>
            <h2>Des prestations d&apos;aide organisees et etudiees au cas par cas.</h2>
            <ul className="list">
              <li>Aide au lancement d&apos;activite</li>
              <li>Fondations digitales et visibilite locale</li>
              <li>Accompagnement humain avant toute decision de paiement</li>
            </ul>
          </aside>
        </section>

        <section id="programme" className="panel stack">
          <div>
            <p className="eyebrow">Notre conviction</p>
            <h2 className="section-title">
              Vous n&apos;avez pas besoin d&apos;etre parfait pour commencer.
            </h2>
            <p className="section-text">
              Nous ne recherchons pas des projets parfaits. Nous recherchons des
              personnes motivees, des personnes qui ont envie d&apos;avancer, qui
              croient en leur projet malgre les difficultes.
            </p>
          </div>

          <div className="chip-row">
            {audience.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="grid">
          {servicePacks.map((item) => (
            <article key={item.title} className="card">
              <p className="eyebrow">Prestation d&apos;aide</p>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </section>

        <section className="panel stack">
          <div>
            <p className="eyebrow">Parcours</p>
            <h2 className="section-title">
              Un accompagnement organise avant toute validation.
            </h2>
          </div>
          <div className="list-grid">
            {processSteps.map((item) => (
              <div key={item} className="list-card">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="panel stack">
          <div>
            <p className="eyebrow">Ce que nous pouvons vous apporter</p>
            <h2 className="section-title">
              Des fondations digitales utiles, adaptees a votre besoin.
            </h2>
          </div>
          <div className="list-grid">
            {supportItems.map((item) => (
              <div key={item} className="list-card">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="grid">
          <article className="card">
            <p className="eyebrow">Pourquoi ce programme</p>
            <h2>Une initiative concrete</h2>
            <p>
              C&apos;est pour cette raison que nous avons cree le Programme d&apos;Aide
              aux Entrepreneurs Genesis Connect, une initiative francaise portee
              par un collectif de professionnels souhaitant apporter leur pierre
              a l&apos;edifice.
            </p>
          </article>
          <article className="card">
            <p className="eyebrow">Notre approche</p>
            <h2>Un accompagnement humain</h2>
            <p>
              Chaque accompagnement est etudie individuellement. Nous adaptons
              l&apos;aide a la situation reelle du porteur de projet, sans promesse
              vide ni automatisation froide.
            </p>
          </article>
          <article className="card">
            <p className="eyebrow">Notre exigence</p>
            <h2>10 projets maximum</h2>
            <p>
              Chaque session est limitee a 10 projets maximum afin de rester
              disponibles, a l&apos;ecoute et de construire un accompagnement serieux
              pour chaque entrepreneur retenu.
            </p>
          </article>
        </section>

        <section className="split">
          <article className="panel stack">
            <p className="eyebrow">Selection limitee</p>
            <h2 className="section-title">Aider moins, mais aider correctement.</h2>
            <p className="section-text">
              Nous preferons aider moins de personnes mais les aider
              correctement. Cela nous permet de prendre le temps necessaire pour
              etudier chaque situation avec attention.
            </p>
          </article>
          <article className="panel stack">
            <p className="eyebrow">Si votre candidature n&apos;est pas retenue</p>
            <h2 className="section-title">Ne prenez jamais cela comme un echec.</h2>
            <p className="section-text">
              Cela ne signifie pas que votre projet n&apos;est pas bon. Cela signifie
              simplement que nous avons recu plus de demandes que nous pouvions
              raisonnablement accompagner sur cette periode.
            </p>
          </article>
        </section>

        <section className="panel stack">
          <p className="eyebrow">Validation et paiement</p>
          <h2 className="section-title">
            Aucun paiement n&apos;est realise sur le site Aide.
          </h2>
          <p className="section-text">
            Chaque dossier est d&apos;abord etudie par notre equipe. Si votre projet
            est retenu, un lien de paiement vous est ensuite envoye par e-mail
            avec le recapitulatif de l&apos;accompagnement valide.
          </p>
          <p className="section-text">
            Avant l&apos;envoi du lien, nous pouvons vous demander de confirmer les
            informations suivantes afin de cadrer correctement la mission.
          </p>
          <div className="list-grid">
            {paymentInfos.map((item) => (
              <div key={item} className="list-card">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="panel stack">
          <p className="eyebrow">Notre message pour vous</p>
          <h2 className="section-title">
            Vous ne decouvrirez jamais ce dont vous etes capable si vous
            abandonnez aujourd&apos;hui.
          </h2>
          <p className="section-text">
            Personne ne peut garantir le succes. Mais chaque entreprise qui
            existe aujourd&apos;hui a commence par une simple idee. Chaque
            entrepreneur a connu des periodes de doute. Chaque reussite est
            passee par des moments difficiles.
          </p>
          <p className="section-text">
            Alors continuez. Croyez en votre projet. Travaillez chaque jour.
            Apprenez. Evoluez. Et laissez-nous vous aider a construire les
            fondations de votre presence digitale.
          </p>
        </section>

        <ApplicationForm />

        <p className="footer-copy">
          Genesis Connect • La Premiere Pierre est pense comme un site separe
          pour garder un message clair, humain et fort autour de l&apos;aide aux
          entrepreneurs francais.
        </p>
        <div className="footer-links">
          <Link href="/mentions-legales">Mentions legales</Link>
          <Link href="/conditions-generales">Conditions d&apos;utilisation</Link>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
