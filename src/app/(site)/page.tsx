import Link from "next/link";
import { OpenBadge } from "@/components/OpenBadge";
import { formatItalianDate, getSite, paragraphs } from "@/lib/site";
import { whatsappHref } from "@/lib/hours";

export default async function HomePage() {
  const site = await getSite();
  const { settings } = site;

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{settings.homeEyebrow}</p>
            <h1>{settings.homeTitle}</h1>
            <p className="lead">{settings.homeLead}</p>
            <div className="actions">
              <Link className="btn btn-primary" href="/contatti">
                Richiedi una consulenza
              </Link>
              <a className="btn btn-secondary" href="#whatsapp">
                Scrivici su WhatsApp
              </a>
            </div>
            <div className="status-row" aria-live="polite">
              {site.offices.map((office) => (
                <OpenBadge key={office.slug} office={office} closures={site.closures} />
              ))}
            </div>
          </div>
          <div className="hero-logo">
            <img src="/logo.png" alt="Assilaghi di Luca ed Eleonora Torre" width={280} height={251} />
          </div>
        </div>
      </section>

      <section className="section" id="whatsapp">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Contatto diretto</p>
            <h2>WhatsApp delle due sedi</h2>
          </div>
          <div className="grid-2">
            {site.offices.map((office) => (
              <article className="card" key={office.slug}>
                <h3>{office.name}</h3>
                <p>WhatsApp {office.whatsapp}</p>
                <a className="btn btn-primary" href={whatsappHref(office.whatsapp)} target="_blank" rel="noopener noreferrer">
                  Scrivi a {office.name}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Servizi</p>
            <h2>Privati e imprese</h2>
            <p className="lead">Schede dedicate per orientarti, poi ne parliamo in sede o a distanza.</p>
          </div>
          <div className="cards">
            {site.services.map((service) => (
              <article className="card" key={service.slug}>
                <p className="eyebrow">{service.audience}</p>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <Link className="more" href={`/servizi/${service.slug}`}>
                  Apri la scheda
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Mandati</p>
            <h2>Le nostre compagnie mandatarie</h2>
          </div>
          <ul className="company-list">
            {settings.companies.map((company) => (
              <li key={company}>{company}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Il nostro modo di lavorare</p>
            <h2>Perché scegliere Assilaghi</h2>
          </div>
          <div className="grid-3">
            {settings.why.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Aggiornamenti</p>
            <h2>News</h2>
          </div>
          <div className="grid-3">
            {site.news.slice(0, 3).map((item) => (
              <article className="card" key={item.slug}>
                <p className="eyebrow">{formatItalianDate(item.published_on)}</p>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <Link className="more" href={`/news/${item.slug}`}>
                  Leggi
                </Link>
              </article>
            ))}
          </div>
          {site.news.length === 0 ? <p>{paragraphs("Al momento non ci sono aggiornamenti pubblicati.")[0]}</p> : null}
        </div>
      </section>
    </>
  );
}
