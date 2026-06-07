"use client";

import { useState } from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: an eigenen Endpoint / Supabase anbinden (eigener Arbeitsschritt)
    if (!email.includes("@")) return;
    setDone(true);
  }

  return (
    <header className={styles.hero}>
      {/* ---------- Basis-Hintergrund ---------- */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.baseGradient} />
      </div>

      {/* ---------- Stage ----------
          Covert den Hero im Seitenverhältnis des Regals. Regal + Gesicht
          liegen darin → skalieren im Gleichschritt, relative Lage bleibt. */}
      <div className={styles.stage} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero/bookwall.jpg" alt="" className={styles.bookwall} />
        <div className={styles.glowBlue} />
        <div className={styles.glowWarm} />

        {/* weiße Rück-Ebene L2 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero/face-back.png" alt="" className={styles.faceBack} />

      </div>

      {/* ---------- Overlays: Scrims + Noise — faden Regal + L2 an den Rändern ---------- */}
      <div className={styles.overlays} aria-hidden="true">
        <div className={styles.noise} />
        <div className={styles.scrimTop} />
        <div className={styles.scrimBottom} />
      </div>

      {/* ---------- Vordergrund-Linien L3/L4 ----------
          Eigene Stage (gleiche Geometrie wie .stage → ans Regal gekoppelt),
          aber ÜBER den Overlays → die Linien werden an den Rändern NICHT
          ausgefadet, sondern liegen über dem Regal-/L2-Fade. */}
      <div className={styles.stageFg} aria-hidden="true">
        <div className={styles.fgWrap}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero/face-fg-3.png" alt="" className={styles.fgBack} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero/face-fg-4.png" alt="" className={styles.fgBack} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero/face-fg-3.png" alt="" className={styles.fgFront} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero/face-fg-4.png" alt="" className={styles.fgFront} />
        </div>
      </div>

      {/* ---------- Nav ---------- */}
      <nav className={styles.nav} aria-label="Hauptnavigation">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/wordmark-light.png" alt="Agricoli" className={styles.logo} />
      </nav>

      {/* ---------- Inhalt ---------- */}
      <div className={styles.content}>
        <p className={styles.kicker}>Eine Lernapp für Schüler</p>

        <h1 className={styles.headline}>
          Mehr als ein Tool.
          <br />
          Ein Mentor.
        </h1>

        <p className={styles.sub}>
          Agricoli ist die Lern-App mit dem KI-Mentor, der dich kennt, dranbleibt
          — und aus jeder Lernsession Wissen baut, das bleibt.
        </p>

        {done ? (
          <p className={styles.note} role="status">
            Danke — du bist auf der Warteliste. Wir melden uns zum Start.
          </p>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <input
              className={styles.input}
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              placeholder="Deine E-Mail"
              aria-label="Deine E-Mail-Adresse"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className={styles.button} type="submit">
              Auf die Warteliste
            </button>
          </form>
        )}
      </div>
    </header>
  );
}
