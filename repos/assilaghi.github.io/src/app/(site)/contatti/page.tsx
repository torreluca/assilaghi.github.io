import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { telHref, whatsappHref } from "@/lib/hours";
import { getOffices, getSettings } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contatti e richiesta di consulenza",
  description: "Richiedi una consulenza ad Assilaghi oppure scrivi su WhatsApp alle sedi di Gavirate e Luino.",
};

export default async function ContactPage() {
  const [settings, offices] = await Promise.all([getSettings(), getOffices()]);
  return (
    <>
      <section className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Contatti</p>
          <h1>Richiedi una consulenza</h1>
          <p className="lead">Compila il modulo oppure scrivi direttamente alla sede che preferisci. I dati servono solo per ricontattarti.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <ContactForm />
          <div className="stack">
            {offices.map((office) => (
              <article className="card" key={office.slug} id={`whatsapp-${office.slug}`}>
                <h2>{office.name}</h2>
                <p>
                  {office.address}, {office.cap} {office.city}
                </p>
                <div className="actions">
                  <a className="btn btn-primary" href={whatsappHref(office.whatsapp)} target="_blank" rel="noopener noreferrer">
                    WhatsApp {office.whatsapp}
                  </a>
                  <a className="btn btn-secondary" href={telHref(office.phone)}>
                    Chiama {office.phone}
                  </a>
                </div>
              </article>
            ))}
            <article className="card">
              <h2>Email e PEC</h2>
              <p>
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
                <br />
                <a href={`mailto:${settings.pec}`}>{settings.pec}</a>
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
