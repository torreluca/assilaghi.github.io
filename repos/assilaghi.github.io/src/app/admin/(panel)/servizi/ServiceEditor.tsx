"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import type { Service } from "@/lib/types";

export function ServiceEditor({ service }: { service: Service }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/services", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id: service.id,
        title: data.get("title"),
        audience: data.get("audience"),
        summary: data.get("summary"),
        body: data.get("body"),
        published: data.get("published") === "on",
      }),
    });
    setMessage(response.ok ? "Scheda aggiornata." : "Salvataggio non riuscito.");
    router.refresh();
  }

  return (
    <form className="form admin-card" onSubmit={onSubmit}>
      <h2>{service.title}</h2>
      <label>Titolo<input name="title" defaultValue={service.title} required /></label>
      <label>Destinatari<input name="audience" defaultValue={service.audience} required /></label>
      <label>Sintesi<textarea name="summary" defaultValue={service.summary} required /></label>
      <label>Testo della scheda<textarea name="body" defaultValue={service.body} required /></label>
      <label className="check">
        <input name="published" type="checkbox" defaultChecked={service.published} />
        Pubblicata sul sito
      </label>
      <button className="btn btn-primary" type="submit">Salva scheda</button>
      {message ? <p role="status">{message}</p> : null}
    </form>
  );
}
