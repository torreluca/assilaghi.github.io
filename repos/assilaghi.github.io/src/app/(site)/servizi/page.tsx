import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servizi assicurativi",
  description: "Servizi assicurativi Assilaghi per privati e imprese: auto, casa, salute, aziende, viaggi, previdenza.",
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <section className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Servizi</p>
          <h1>Coperture per privati e imprese</h1>
          <p className="lead">In agenzia la proposta viene costruita sulla situazione concreta della persona, della famiglia o dell&apos;impresa.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap cards">
          {services.map((service) => (
            <article className="card" key={service.slug}>
              <p className="eyebrow">{service.audience}</p>
              <h2>{service.title}</h2>
              <p>{service.summary}</p>
              <Link className="more" href={`/servizi/${service.slug}`}>
                Leggi la scheda
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
