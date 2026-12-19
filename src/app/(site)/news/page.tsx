import type { Metadata } from "next";
import Link from "next/link";
import { formatItalianDate, getNews } from "@/lib/site";

export const metadata: Metadata = {
  title: "News e aggiornamenti",
  description: "Aggiornamenti di Assilaghi su orari, documenti precontrattuali e tutela del cliente.",
};

export default async function NewsPage() {
  const news = await getNews();
  return (
    <>
      <section className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">News</p>
          <h1>Aggiornamenti</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          {news.map((item) => (
            <article className="card" key={item.slug}>
              <p className="eyebrow">{formatItalianDate(item.published_on)}</p>
              <h2>{item.title}</h2>
              <p>{item.excerpt}</p>
              <Link className="more" href={`/news/${item.slug}`}>
                Leggi l&apos;articolo
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
