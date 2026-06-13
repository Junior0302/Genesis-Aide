"use client";

import { FormEvent, useRef, useState } from "react";
import {
  APPLICATION_ASSETS,
  APPLICATION_NEEDS,
  APPLICATION_STAGES,
} from "../lib/applicationForm";

export default function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const startedAtRef = useRef(0);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      city: String(formData.get("city") ?? ""),
      businessName: String(formData.get("businessName") ?? ""),
      siret: String(formData.get("siret") ?? ""),
      creationDate: String(formData.get("creationDate") ?? ""),
      sector: String(formData.get("sector") ?? ""),
      activity: String(formData.get("activity") ?? ""),
      stage: String(formData.get("stage") ?? ""),
      needs: formData.getAll("needs").map(String),
      story: String(formData.get("story") ?? ""),
      assets: formData.getAll("assets").map(String),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
      startedAt: startedAtRef.current || undefined,
    };

    try {
      const response = await fetch("/api/application", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Impossible d'envoyer la candidature.");
      }

      setSubmitted(true);
      form.reset();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Impossible d'envoyer la candidature."
      );
    } finally {
      setIsSubmitting(false);
    }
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

      <form
        className="form-grid"
        onSubmit={handleSubmit}
        onFocusCapture={() => {
          if (!startedAtRef.current) startedAtRef.current = Date.now();
        }}
        onPointerDown={() => {
          if (!startedAtRef.current) startedAtRef.current = Date.now();
        }}
      >
        <div className="field">
          <label htmlFor="fullName">Nom et prenom</label>
          <input id="fullName" name="fullName" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="phone">Telephone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required />
        </div>
        <div className="field">
          <label htmlFor="email">Adresse e-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field">
          <label htmlFor="city">Ville</label>
          <input id="city" name="city" type="text" autoComplete="address-level2" required />
        </div>

        <div className="field">
          <label htmlFor="businessName">Nom de votre entreprise</label>
          <input id="businessName" name="businessName" type="text" autoComplete="organization" required />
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
            {APPLICATION_STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="field field-full option-group">
          <legend>Quels sont vos besoins ?</legend>
          <div className="check-grid">
            {APPLICATION_NEEDS.map((need) => (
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
            {APPLICATION_ASSETS.map((asset) => (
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

        <div className="field field-full honey-field" aria-hidden="true">
          <label htmlFor="website">Site web</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {error ? <p className="form-error">{error}</p> : null}

        <div className="field field-full submit-row">
          <button className="button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Envoi en cours" : "Envoyer ma candidature"}
          </button>
        </div>
      </form>
    </section>
  );
}
