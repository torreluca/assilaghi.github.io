"use client";

import { useEffect, useState } from "react";
import { mapsHref } from "@/lib/hours";
import { readConsent } from "./CookieBanner";

export function MapEmbed({ query, title }: { query: string; title: string }) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const sync = () => setAllowed(Boolean(readConsent()?.preferences));
    sync();
    window.addEventListener("assilaghi-consent", sync);
    return () => window.removeEventListener("assilaghi-consent", sync);
  }, []);

  return (
    <div className="stack">
      <a className="btn btn-secondary" href={mapsHref(query)} target="_blank" rel="noopener noreferrer">
        Indicazioni stradali
      </a>
      {allowed ? (
        <iframe
          title={title}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
          width="100%"
          height="280"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ border: 0, borderRadius: 16 }}
        />
      ) : (
        <p className="muted">La mappa incorporata si carica solo se acconsenti ai cookie di preferenza. Il link alle indicazioni resta sempre disponibile.</p>
      )}
    </div>
  );
}
