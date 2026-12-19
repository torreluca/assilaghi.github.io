"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export type Consent = {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  decidedAt: string;
  version: number;
};

const KEY = "assilaghi_cookie_consent";
const VERSION = 1;
const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182;

export function readConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Consent;
    if (parsed.version !== VERSION) return null;
    if (Date.now() - new Date(parsed.decidedAt).getTime() > SIX_MONTHS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function persist(consent: Consent) {
  localStorage.setItem(KEY, JSON.stringify(consent));
  document.cookie = `assilaghi_consent=${consent.preferences ? "1" : "0"}${consent.analytics ? "1" : "0"}; Path=/; Max-Age=${60 * 60 * 24 * 182}; SameSite=Lax`;
  window.dispatchEvent(new Event("assilaghi-consent"));
}

export function CookieBanner() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [preferences, setPreferences] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const current = readConsent();
    if (!current) setOpen(true);
    const reopen = () => {
      const saved = readConsent();
      setPreferences(saved?.preferences ?? false);
      setAnalytics(saved?.analytics ?? false);
      setCustomize(true);
      setOpen(true);
    };
    window.addEventListener("assilaghi-open-cookies", reopen);
    return () => window.removeEventListener("assilaghi-open-cookies", reopen);
  }, []);

  function decide(next: { preferences: boolean; analytics: boolean }) {
    persist({
      necessary: true,
      preferences: next.preferences,
      analytics: next.analytics,
      decidedAt: new Date().toISOString(),
      version: VERSION,
    });
    setOpen(false);
    setCustomize(false);
  }

  if (!open || pathname.startsWith("/admin")) return null;

  return (
    <div className="cookie" role="dialog" aria-modal="true" aria-labelledby="cookie-title" aria-describedby="cookie-text">
      <div className="cookie-top">
        <h2 id="cookie-title">Preferenze cookie</h2>
        <button
          className="icon-close"
          type="button"
          aria-label="Chiudi e rifiuta i cookie non necessari"
          onClick={() => decide({ preferences: false, analytics: false })}
        >
          ×
        </button>
      </div>
      <p id="cookie-text">
        Usiamo cookie tecnici necessari al funzionamento del sito. I cookie di preferenza, usati ad esempio per
        caricare le mappe, e gli eventuali cookie analitici restano disattivati finché non esprimi una scelta.
        Chiudere questo banner con la X equivale a rifiutare i cookie non necessari. Puoi cambiare idea in ogni
        momento da «Gestisci cookie» nel footer. Dettagli nella{" "}
        <a href="/cookie">Cookie Policy</a> e nella <a href="/privacy">Privacy Policy</a>.
      </p>
      {customize ? (
        <div className="pref-list">
          <div className="pref">
            <strong>Tecnici essenziali</strong>
            <p className="muted">Sempre attivi. Servono a ricordare la scelta sui cookie e a proteggere l&apos;area riservata.</p>
          </div>
          <label className="pref check">
            <input type="checkbox" checked={preferences} onChange={(event) => setPreferences(event.target.checked)} />
            <span>
              <strong>Preferenze e mappe</strong>
              <br />
              Consente di caricare la mappa incorporata delle sedi. Senza consenso restano disponibili i link esterni per le indicazioni.
            </span>
          </label>
          <label className="pref check">
            <input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} />
            <span>
              <strong>Analitici</strong>
              <br />
              Eventuali statistiche di visita, solo se l&apos;agenzia le attiva. Oggi non è installato alcuno strumento analitico di terze parti.
            </span>
          </label>
        </div>
      ) : null}
      <div className="cookie-actions">
        <button className="btn btn-primary" type="button" onClick={() => decide({ preferences: true, analytics: true })}>
          Accetta tutti
        </button>
        <button className="btn btn-secondary" type="button" onClick={() => decide({ preferences: false, analytics: false })}>
          Rifiuta non necessari
        </button>
        {customize ? (
          <button className="btn btn-ghost" type="button" onClick={() => decide({ preferences, analytics })}>
            Salva preferenze
          </button>
        ) : (
          <button className="btn btn-ghost" type="button" onClick={() => setCustomize(true)}>
            Personalizza
          </button>
        )}
      </div>
    </div>
  );
}

export function ManageCookiesButton() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("assilaghi-open-cookies"))}>
      Gestisci cookie
    </button>
  );
}
