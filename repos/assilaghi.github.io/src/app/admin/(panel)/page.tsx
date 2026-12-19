import type { Metadata } from "next";
import Link from "next/link";
import { getNews, getRequests, getServices } from "@/lib/site";

export const metadata: Metadata = { title: "Pannello", robots: { index: false, follow: false } };

export default async function AdminHome() {
  const [requests, news, services] = await Promise.all([getRequests(), getNews(true), getServices(true)]);
  const open = requests.filter((item) => item.status !== "chiusa").length;
  return (
    <>
      <h1>Panoramica</h1>
      <div className="grid-3">
        <article className="admin-card">
          <h2>{open}</h2>
          <p>Richieste ancora aperte</p>
          <Link href="/admin/richieste">Apri le richieste</Link>
        </article>
        <article className="admin-card">
          <h2>{services.length}</h2>
          <p>Schede servizio</p>
          <Link href="/admin/servizi">Modifica i servizi</Link>
        </article>
        <article className="admin-card">
          <h2>{news.length}</h2>
          <p>Articoli</p>
          <Link href="/admin/news">Gestisci le news</Link>
        </article>
      </div>
    </>
  );
}
