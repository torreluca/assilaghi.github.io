"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import type { TransparencyDoc } from "@/lib/types";

export function DocumentManager({ docs }: { docs: TransparencyDoc[] }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function upload(event: FormEvent<HTMLFormElement>, slug: string) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    data.set("slug", slug);
    const response = await fetch("/api/admin/documents", { method: "POST", body: data });
    const payload = (await response.json().catch(() => ({}))) as { error?: string };
    setMessage(response.ok ? "Documento caricato." : payload.error || "Caricamento non riuscito.");
    router.refresh();
  }

  return (
    <>
      {message ? <p role="status">{message}</p> : null}
      {docs.map((doc) => (
        <form className="form admin-card" key={doc.slug} onSubmit={(event) => upload(event, doc.slug)}>
          <h2>{doc.title}</h2>
          <p>{doc.description}</p>
          <p className="muted">{doc.has_file ? `File attuale: ${doc.filename}` : "Nessun PDF caricato"}</p>
          <label>
            PDF
            <input name="file" type="file" accept="application/pdf" required />
          </label>
          <button className="btn btn-primary" type="submit">Carica PDF</button>
        </form>
      ))}
    </>
  );
}
