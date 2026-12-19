"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import type { NewsItem } from "@/lib/types";

export function NewsManager({ news }: { news: NewsItem[] }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/news", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        title: data.get("title"),
        excerpt: data.get("excerpt"),
        body: data.get("body"),
        published_on: data.get("published_on"),
        published: data.get("published") === "on",
      }),
    });
    setMessage(response.ok ? "Articolo creato." : "Creazione non riuscita.");
    if (response.ok) event.currentTarget.reset();
    router.refresh();
  }

  return (
    <>
      <form className="form admin-card" onSubmit={create}>
        <h2>Nuovo articolo</h2>
        <label>Titolo<input name="title" required /></label>
        <label>Estratto<textarea name="excerpt" required /></label>
        <label>Testo<textarea name="body" required /></label>
        <label>Data<input name="published_on" type="date" required /></label>
        <label className="check"><input name="published" type="checkbox" defaultChecked /> Pubblicato</label>
        <button className="btn btn-primary" type="submit">Crea articolo</button>
        {message ? <p role="status">{message}</p> : null}
      </form>
      {news.map((item) => (
        <form
          className="form admin-card"
          key={item.id}
          onSubmit={async (event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            await fetch("/api/admin/news", {
              method: "PUT",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                id: item.id,
                title: data.get("title"),
                excerpt: data.get("excerpt"),
                body: data.get("body"),
                published_on: data.get("published_on"),
                published: data.get("published") === "on",
              }),
            });
            router.refresh();
          }}
        >
          <label>Titolo<input name="title" defaultValue={item.title} required /></label>
          <label>Estratto<textarea name="excerpt" defaultValue={item.excerpt} required /></label>
          <label>Testo<textarea name="body" defaultValue={item.body} required /></label>
          <label>Data<input name="published_on" type="date" defaultValue={item.published_on} required /></label>
          <label className="check"><input name="published" type="checkbox" defaultChecked={item.published} /> Pubblicato</label>
          <div className="actions">
            <button className="btn btn-primary" type="submit">Aggiorna</button>
            <button
              className="btn btn-secondary"
              type="button"
              onClick={async () => {
                await fetch(`/api/admin/news?id=${item.id}`, { method: "DELETE" });
                router.refresh();
              }}
            >
              Elimina
            </button>
          </div>
        </form>
      ))}
    </>
  );
}
