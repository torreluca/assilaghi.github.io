import type { Metadata } from "next";
import { getSettings } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Informativa privacy ai sensi dell'art. 13 GDPR di Assilaghi di Torre Luca ed Eleonora e C. s.a.s.",
};

export default async function PrivacyPage() {
  const settings = await getSettings();
  return (
    <section className="section">
      <article className="wrap prose">
        <p className="eyebrow">Art. 13 Regolamento (UE) 2016/679</p>
        <h1>Privacy Policy</h1>
        <p>Ultimo aggiornamento: 19 dicembre 2026.</p>

        <h2>Titolare del trattamento</h2>
        <p>
          Il titolare è {settings.legalName}, sede legale {settings.legalAddress}, C.F. e P.IVA {settings.vat},
          PEC <a href={`mailto:${settings.pec}`}>{settings.pec}</a>, email <a href={`mailto:${settings.email}`}>{settings.email}</a>.
        </p>

        <h2>Dati trattati e finalità</h2>
        <p>Questo sito tratta dati personali solo per finalità determinate:</p>
        <ul>
          <li>
            <strong>Richieste di consulenza.</strong> Nome, cognome, email, telefono, sede preferita, servizio di interesse e messaggio,
            inviati con il modulo Contatti. La base giuridica è il consenso e l&apos;esecuzione di misure precontrattuali richieste dall&apos;interessato.
          </li>
          <li>
            <strong>Navigazione e sicurezza.</strong> Dati tecnici strettamente necessari al funzionamento del sito e alla conservazione
            della scelta sui cookie. La base giuridica è il legittimo interesse a erogare un sito sicuro e funzionante.
          </li>
          <li>
            <strong>Area riservata.</strong> Il cookie di sessione dell&apos;amministratore è tecnico e serve solo all&apos;accesso al pannello di gestione.
          </li>
        </ul>
        <p>
          Il conferimento dei dati del modulo è facoltativo, ma senza i campi obbligatori e senza il consenso privacy non possiamo ricontattarti.
          Non usiamo i dati del modulo per newsletter o comunicazioni commerciali non richieste.
        </p>

        <h2>Destinatari</h2>
        <p>
          I dati delle richieste sono consultabili solo dal personale autorizzato dell&apos;agenzia tramite il pannello di gestione.
          Il sito è ospitato su infrastruttura tecnica del fornitore di pubblicazione. Non vendiamo i dati e non li comunichiamo a terzi per finalità di marketing.
          La mappa incorporata di Google viene caricata solo dopo il consenso ai cookie di preferenza; in quel caso Google può trattare dati di navigazione secondo la propria informativa.
        </p>

        <h2>Conservazione</h2>
        <p>
          Le richieste di consulenza sono conservate per 24 mesi dalla ricezione, salvo che servano più a lungo per gestire il rapporto precontrattuale o un obbligo di legge.
          La scelta sui cookie è conservata per 6 mesi, poi viene chiesta di nuovo. I log tecnici, se generati dall&apos;hosting, seguono i tempi del fornitore e sono limitati alla sicurezza.
        </p>

        <h2>Diritti</h2>
        <p>
          Puoi chiedere accesso, rettifica, cancellazione, limitazione, opposizione e portabilità, e revocare il consenso senza pregiudicare i trattamenti già effettuati.
          Le richieste si inviano a <a href={`mailto:${settings.email}`}>{settings.email}</a> o via PEC a <a href={`mailto:${settings.pec}`}>{settings.pec}</a>.
          Hai inoltre diritto di proporre reclamo al Garante per la protezione dei dati personali, <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">www.garanteprivacy.it</a>.
        </p>

        <h2>Cookie</h2>
        <p>
          L&apos;elenco dei cookie e le modalità di consenso sono descritti nella <a href="/cookie">Cookie Policy</a>.
        </p>
      </article>
    </section>
  );
}
