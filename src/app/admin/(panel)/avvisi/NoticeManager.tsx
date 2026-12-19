"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Notice } from "@/lib/types";

export function NoticeManager({ notices }: { notices: Notice[] }) {
  const router = useRouter();

  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    await fetch("/api/admin/notices", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        message: data.get("message"),
        active: data.get("active") === "on",
        starts_on: data.get("starts_on"),
        ends_on: data.get("ends_on"),
      }),
    });
    event.currentTarget.reset();
    router.refresh();
  }

  return (
    <>
      <form className="form admin-card" onSubmit={add}>
        <label>Testo avviso<textarea name="message" required /></label>
        <div className="grid-2">
          <label>Dal<input name="starts_on" type="date" /></label>
          <label>Al<input name="ends_on" type="date" /></label>
        </div>
        <label className="check">
          <input name="active" type="checkbox" defaultChecked />
          Attivo
        </label>
        <button className="btn btn-primary" type="submit">Pubblica avviso</button>
      </form>
      {notices.map((notice) => (
        <article className="admin-card" key={notice.id}>
          <p>{notice.message}</p>
          <p className="muted">
            {notice.active ? "Attivo" : "Disattivo"} · {notice.starts_on || "subito"} – {notice.ends_on || "senza scadenza"}
          </p>
          <button
            type="button"
            onClick={async () => {
              await fetch(`/api/admin/notices?id=${notice.id}`, { method: "DELETE" });
              router.refresh();
            }}
          >
            Elimina
          </button>
        </article>
      ))}
    </>
  );
}
