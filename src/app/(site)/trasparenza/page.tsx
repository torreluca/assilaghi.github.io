import type { Metadata } from "next";
import { formatItalianDate, getDocs, getOffices, getSettings } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trasparenza IVASS",
  description: "Dati societari, iscrizione RUI, compagnie mandatarie e documenti precontrattuali MUP di Assilaghi.",
};

export default async function TransparencyPage() {
  const [settings, offices, docs] = await Promise.all([getSettings(), getOffices(), getDocs()]);
  return (
    <>
      <section className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Art. 79 Regolamento IVASS 40/2018</p>
          <h1>Trasparenza IVASS</h1>
          <p className="lead">
            Informazioni sull&apos;intermediario, sulle sedi, sui recapiti, sulla vigilanza e sui documenti precontrattuali.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <article className="card">
            <h2>Dati della società</h2>
            <p>
              <strong>{settings.legalName}</strong>
              <br />
              Sede legale: {settings.legalAddress}
              <br />
              C.F. / P.IVA: {settings.vat}
              <br />
              P.IVA UE: {settings.vatEu}
              <br />
              CCIAA di {settings.cciaa}
              <br />
              REA: {settings.rea}
              <br />
              PEC: <a href={`mailto:${settings.pec}`}>{settings.pec}</a>
              <br />
              Email: <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
            <p>
              Iscrizione RUI: Sezione {settings.ruiSection}, n. {settings.ruiNumber}, del {settings.ruiDate}.
              <br />
              Soggetto alla vigilanza dell&apos;IVASS.
            </p>
          </article>
          <article className="card">
            <h2>Responsabile dell&apos;intermediazione</h2>
            <p>
              {settings.responsibleName}
              <br />
              {settings.responsibleRole}
              <br />
              Sezione {settings.responsibleSection} — N. {settings.responsibleRui}
              <br />
              Iscrizione del {settings.responsibleRuiDate}
            </p>
            <p>
              {settings.partnerName}, {settings.partnerRole}.
            </p>
            <p>
              Gli estremi di iscrizione si verificano nel{" "}
              <a href={settings.ruiUrl} target="_blank" rel="noopener noreferrer">
                RUI pubblico IVASS
              </a>
              .
            </p>
          </article>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <h2>Sedi operative e recapiti</h2>
          <div className="grid-2">
            {offices.map((office) => (
              <article className="card" key={office.slug}>
                <h3>{office.name}</h3>
                <p>
                  {office.address}, {office.cap} {office.city} ({office.province})
                  <br />
                  Telefono {office.phone}
                  <br />
                  WhatsApp {office.whatsapp}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Compagnie mandatarie</h2>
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
            <h2>Documenti precontrattuali (MUP)</h2>
            <p className="lead">
              Il Modulo Unico Precontrattuale sostituisce gli ex allegati 3, 4, 4-bis e 4-ter, abrogati dal Provvedimento IVASS n. 147/2024.
              L&apos;Allegato 3 riguarda i prodotti assicurativi; l&apos;Allegato 4 riguarda i prodotti di investimento assicurativo (IBIP).
            </p>
          </div>
          <div className="grid-2">
            {docs.map((doc) => (
              <article className="card" key={doc.slug}>
                <h3>{doc.title}</h3>
                <p>{doc.description}</p>
                {doc.has_file ? (
                  <p>
                    <a className="btn btn-primary" href={`/api/documenti/${doc.slug}`}>
                      Scarica {doc.filename || "PDF"}
                    </a>
                    <br />
                    <span className="muted">Aggiornato il {formatItalianDate(doc.updated_at.slice(0, 10))}</span>
                  </p>
                ) : (
                  <p className="muted">Il documento sarà disponibile per il download appena l&apos;agenzia lo carica. In sede viene consegnato prima della sottoscrizione.</p>
                )}
              </article>
            ))}
          </div>
          <p>
            Registro Unico degli Intermediari:{" "}
            <a href={settings.ruiUrl} target="_blank" rel="noopener noreferrer">
              {settings.ruiUrl}
            </a>
            <br />
            Preventivatore pubblico IVASS:{" "}
            <a href={settings.preventivassUrl} target="_blank" rel="noopener noreferrer">
              {settings.preventivassUrl}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
