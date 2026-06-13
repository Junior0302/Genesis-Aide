"use client";

import { FormEvent, useState } from "react";

const needs = [
  "Site internet",
  "Logo",
  "Carte de visite",
  "Referencement SEO",
  "Google Business",
  "Formation PDF",
  "Conseils de lancement",
  "Accompagnement digital",
  "Autre",
];

const existingAssets = [
  "Logo",
  "Photos",
  "Reseaux sociaux",
  "Nom de domaine",
  "Aucun element",
];

const currentStages = [
  "Projet en preparation",
  "Entreprise en creation",
  "Activite recemment lancee",
  "Entreprise deja active",
];

export default function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="candidature" className="panel stack">
      <div>
        <p className="eyebrow">Formulaire de candidature</p>
        <h2 className="section-title">Racontez-nous votre projet.</h2>
        <p className="section-text">
          Chaque candidature est lue avec attention. Ce formulaire pose une base
          serieuse pour comprendre votre histoire, vos besoins et votre niveau
          d&apos;avancement.
        </p>
      </div>

      {submitted ? (
        <div className="success-box">
          <p className="eyebrow">Candidature recue</p>
          <h3>Merci d&apos;avoir tente votre chance.</h3>
          <p>
            Votre candidature a bien ete recue par notre equipe.
          </p>
          <p>
            Nous allons prendre le temps de lire votre histoire et d&apos;etudier
            votre projet avec attention.
          </p>
          <p>Une reponse vous sera envoyee sous 24 heures.</p>
          <p>
            Quelle que soit l&apos;issue de cette candidature, continuez a croire en
            votre projet.
          </p>
          <p>Chaque avancee compte.</p>
          <p>Chaque effort compte.</p>
          <p>
            Et chaque entrepreneur merite de croire en son avenir.
          </p>
          <p>L&apos;equipe Genesis Connect.</p>
        </div>
      ) : null}

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="fullName">Nom et prenom</label>
          <input id="fullName" name="fullName" type="text" required />
        </div>
        <div className="field">
          <label htmlFor="phone">Telephone</label>
          <input id="phone" name="phone" type="tel" required />
        </div>
        <div className="field">
          <label htmlFor="email">Adresse e-mail</label>
          <input id="email" name="email" type="email" required />
        </div>
        <div className="field">
          <label htmlFor="city">Ville</label>
          <input id="city" name="city" type="text" required />
        </div>

        <div className="field">
          <label htmlFor="businessName">Nom de votre entreprise</label>
          <input id="businessName" name="businessName" type="text" required />
        </div>
        <div className="field">
          <label htmlFor="siret">Numero SIRET (facultatif)</label>
          <input id="siret" name="siret" type="text" />
        </div>
        <div className="field">
          <label htmlFor="creationDate">Date de creation</label>
          <input id="creationDate" name="creationDate" type="text" />
        </div>
        <div className="field">
          <label htmlFor="sector">Secteur d&apos;activite</label>
          <input id="sector" name="sector" type="text" required />
        </div>

        <div className="field field-full">
          <label htmlFor="activity">Presentez votre activite</label>
          <textarea id="activity" name="activity" rows={5} required />
        </div>

        <div className="field field-full">
          <label htmlFor="stage">Ou en etes-vous aujourd&apos;hui ?</label>
          <select id="stage" name="stage" defaultValue="" required>
            <option value="" disabled>
              Selectionnez votre situation
            </option>
            {currentStages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="field field-full option-group">
          <legend>Quels sont vos besoins ?</legend>
          <div className="check-grid">
            {needs.map((need) => (
              <label key={need} className="check-item">
                <input type="checkbox" name="needs" value={need} />
                <span>{need}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field field-full">
          <label htmlFor="story">Racontez-nous votre histoire</label>
          <textarea
            id="story"
            name="story"
            rows={8}
            placeholder={"Pourquoi avez-vous decide de vous lancer ? Quels sont vos objectifs ? Quels obstacles rencontrez-vous aujourd'hui ? Pourquoi souhaitez-vous rejoindre le programme Genesis Connect ?"}
            required
          />
        </div>

        <fieldset className="field field-full option-group">
          <legend>Disposez-vous deja de certains elements ?</legend>
          <div className="check-grid">
            {existingAssets.map((asset) => (
              <label key={asset} className="check-item">
                <input type="checkbox" name="assets" value={asset} />
                <span>{asset}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field field-full">
          <label htmlFor="message">Message libre</label>
          <textarea id="message" name="message" rows={5} />
        </div>

        <div className="field field-full submit-row">
          <button className="button" type="submit">
            Envoyer ma candidature
          </button>
        </div>
      </form>
    </section>
  );
}
