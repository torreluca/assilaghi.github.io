import type { Metadata } from "next";
import { getSettings } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reclami e Arbitro Assicurativo",
  description: "Come presentare un reclamo ad Assilaghi, alle compagnie mandatarie, all'IVASS e all'Arbitro Assicurativo.",
};

export default async function ClaimsPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Tutela del cliente</p>
          <h1>Reclami e Arbitro Assicurativo</h1>
          <p className="lead">
            Puoi presentare reclamo all&apos;agenzia, alla compagnia, e ricorrere all&apos;Arbitro Assicurativo o agli altri strumenti previsti dalla legge.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>Reclamo all&apos;agenzia</h2>
          <p>
            Il reclamo può essere inviato a {settings.legalName} con una di queste modalità:
          </p>
          <ul>
            <li>
              PEC: <a href={`mailto:${settings.pec}`}>{settings.pec}</a>
            </li>
            <li>
              Email: <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </li>
            <li>Raccomandata: {settings.claimsAddress}</li>
          </ul>
          <p>
            Indica nome e cognome, recapito, numero di polizza se disponibile, compagnia interessata e una descrizione chiara dei fatti.
            L&apos;agenzia risponde entro <strong>45 giorni</strong> dal ricevimento del reclamo.
          </p>

          <h2>Reclamo alla compagnia</h2>
          <p>
            Se il reclamo riguarda il contratto o la gestione del sinistro, puoi scriverlo anche direttamente alla compagnia mandataria,
            secondo le modalità indicate nella documentazione di polizza e sul sito della compagnia:
          </p>
          <ul>
            {settings.companies.map((company) => (
              <li key={company}>{company}</li>
            ))}
          </ul>

          <h2>Arbitro Assicurativo (AAS)</h2>
          <p>
            L&apos;Arbitro Assicurativo è operativo dal <strong>15 gennaio 2026</strong>. È un organismo indipendente e imparziale per le
            controversie con imprese e intermediari assicurativi. Il ricorso si presenta esclusivamente online, senza necessità di un avvocato.
          </p>
          <p>
            Sito e portale:{" "}
            <a href="https://www.arbitroassicurativo.org" target="_blank" rel="noopener noreferrer">
              https://www.arbitroassicurativo.org
            </a>
          </p>
          <ul>
            <li>Il ricorso è ammissibile solo dopo un reclamo alla compagnia e/o all&apos;intermediario.</li>
            <li>Si può ricorrere se non arriva risposta entro 45 giorni, oppure se la risposta ricevuta non è soddisfacente.</li>
            <li>Il contributo è di 20 euro, rimborsato se il ricorso viene accolto.</li>
            <li>La decisione arriva entro 180 giorni, prorogabili una sola volta di ulteriori 90 giorni nei casi particolarmente complessi.</li>
          </ul>
          <p>
            La decisione dell&apos;AAS non impedisce di rivolgersi successivamente all&apos;Autorità giudiziaria.
          </p>

          <h2>Reclamo all&apos;IVASS</h2>
          <p>
            Resta ferma la facoltà di presentare reclamo all&apos;IVASS, Via del Quirinale 21, 00187 Roma, sito{" "}
            <a href="https://www.ivass.it" target="_blank" rel="noopener noreferrer">
              https://www.ivass.it
            </a>
            , PEC <a href="mailto:tutela.consumatore@pec.ivass.it">tutela.consumatore@pec.ivass.it</a>.
            Il reclamo all&apos;IVASS non sostituisce il preventivo reclamo all&apos;intermediario o alla compagnia quando si intende ricorrere all&apos;Arbitro Assicurativo.
          </p>

          <h2>Altri sistemi stragiudiziali</h2>
          <p>È possibile avvalersi anche degli altri sistemi di risoluzione stragiudiziale previsti dalla normativa vigente, tra cui:</p>
          <ul>
            <li>mediazione civile ai sensi del D.Lgs. 28/2010;</li>
            <li>negoziazione assistita;</li>
            <li>conciliazione paritetica ANIA, ove prevista per la controversia.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
