"use client";

import { useRouter } from "next/navigation";
import type { ContactRequest } from "@/lib/types";

export function RequestList({ requests }: { requests: ContactRequest[] }) {
  const router = useRouter();
  if (requests.length === 0) return <p>Nessuna richiesta ricevuta.</p>;

  return (
    <div className="stack">
      {requests.map((item) => (
        <article className="admin-card" key={item.id}>
          <h2>
            {item.first_name} {item.last_name}
          </h2>
          <p>
            {item.email} · {item.phone}
            <br />
            Sede: {item.office} · Servizio: {item.service}
            <br />
            Ricevuta il {new Date(item.created_at).toLocaleString("it-IT", { timeZone: "Europe/Rome" })}
          </p>
          <p>{item.message}</p>
          <form
            className="form"
            onSubmit={async (event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              await fetch("/api/admin/requests", {
                method: "PATCH",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({
                  id: item.id,
                  status: data.get("status"),
                  notes: data.get("notes"),
                }),
              });
              router.refresh();
            }}
          >
            <label>
              Stato
              <select name="status" defaultValue={item.status}>
                <option value="nuova">Nuova</option>
                <option value="in_lavorazione">In lavorazione</option>
                <option value="chiusa">Chiusa</option>
              </select>
            </label>
            <label>
              Note interne
              <textarea name="notes" defaultValue={item.notes} />
            </label>
            <button className="btn btn-primary" type="submit">Aggiorna richiesta</button>
          </form>
        </article>
      ))}
    </div>
  );
}
