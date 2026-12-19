"use client";

import { FormEvent, useState } from "react";

const SERVICES = [
  "Auto e Moto",
  "Casa e Famiglia",
  "Salute e Vita",
  "Aziende e Imprese",
  "Viaggi e Tempo Libero",
  "Previdenza e Risparmio",
  "Altro",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        firstName: data.get("firstName"),
        lastName: data.get("lastName"),
        email: data.get("email"),
        phone: data.get("phone"),
        office: data.get("office"),
        service: data.get("service"),
        message: data.get("message"),
        privacy: data.get("privacy") === "on",
        website: data.get("website"),
      }),
    });
    const payload = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setStatus("error");
      setMessage(payload.error || "Non è stato possibile inviare la richiesta. Riprova tra poco.");
      return;
    }
    form.reset();
    setStatus("ok");
    setMessage("Richiesta inviata. Ti ricontatteremo appena possibile.");
  }

  return (
    <form className="form card" onSubmit={onSubmit} noValidate>
      <div className="grid-2">
        <label>
          Nome
          <input name="firstName" autoComplete="given-name" required maxLength={80} />
        </label>
        <label>
          Cognome
          <input name="lastName" autoComplete="family-name" required maxLength={80} />
        </label>
      </div>
      <div className="grid-2">
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={120} />
        </label>
        <label>
          Telefono
          <input name="phone" type="tel" autoComplete="tel" required maxLength={40} />
        </label>
      </div>
      <div className="grid-2">
        <label>
          Sede preferita
          <select name="office" defaultValue="Gavirate" required>
            <option>Gavirate</option>
            <option>Luino</option>
            <option>Indifferente</option>
          </select>
        </label>
        <label>
          Servizio
          <select name="service" defaultValue="Auto e Moto" required>
            {SERVICES.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Messaggio
        <textarea name="message" required maxLength={2000} />
      </label>
      <label className="check" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        Sito web
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="check">
        <input name="privacy" type="checkbox" required />
        <span>
          Ho letto l&apos;<a href="/privacy">informativa privacy</a> e acconsento al trattamento dei dati per essere ricontattato in merito alla richiesta.
        </span>
      </label>
      {status === "ok" ? <p className="success" role="status">{message}</p> : null}
      {status === "error" ? <p className="error" role="alert">{message}</p> : null}
      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Invio in corso…" : "Invia la richiesta"}
      </button>
    </form>
  );
}
