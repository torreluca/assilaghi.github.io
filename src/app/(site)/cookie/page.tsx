import type { Metadata } from "next";
import { getSettings } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy di Assilaghi, conforme alle linee guida del Garante Privacy.",
};

export default async function CookiePage() {
  const settings = await getSettings();
  return (
    <section className="section">
      <article className="wrap prose">
        <p className="eyebrow">Linee guida cookie del Garante Privacy</p>
        <h1>Cookie Policy</h1>
        <p>Ultimo aggiornamento: 19 dicembre 2026.</p>
        <p>
          Titolare: {settings.legalName}, {settings.legalAddress}, email {settings.email}, PEC {settings.pec}.
        </p>

        <h2>Cosa sono</h2>
        <p>
          I cookie sono piccoli file salvati sul dispositivo. Tecnologie simili, come la memoria locale del browser, sono trattate con le stesse regole di scelta.
          Al primo accesso nessun cookie non necessario viene attivato.
        </p>

        <h2>Cookie tecnici essenziali</h2>
        <p>Sempre attivi, perché necessari a erogare il sito e a ricordare la tua scelta.</p>
        <ul>
          <li>
            <strong>assilaghi_cookie_consent</strong> (memoria locale): conserva Accetta, Rifiuta o le preferenze scelte. Durata: 6 mesi.
          </li>
          <li>
            <strong>assilaghi_consent</strong>: cookie tecnico di prima parte che registra se hai autorizzato preferenze e analitici. Durata: 6 mesi.
          </li>
          <li>
            <strong>assilaghi_admin</strong>: cookie tecnico di sessione, usato solo se accedi all&apos;area riservata. Durata: 12 ore.
          </li>
        </ul>

        <h2>Preferenze e mappe</h2>
        <p>
          Solo con il tuo consenso carichiamo la mappa incorporata delle sedi. Senza consenso restano i link esterni alle indicazioni stradali,
          che si aprono su un altro sito solo se li selezioni.
        </p>

        <h2>Analitici</h2>
        <p>
          La categoria è predisposta nel banner. Alla data di questa informativa il sito non installa strumenti analitici di terze parti.
          Se in futuro verranno attivati, partiranno solo dopo il consenso.
        </p>

        <h2>Come scegliere</h2>
        <p>
          Il banner propone con pari evidenza «Accetta tutti», «Rifiuta non necessari» e «Personalizza». La X chiude il banner e equivale al rifiuto dei cookie non necessari.
          Puoi modificare o revocare la scelta in ogni momento con «Gestisci cookie» nel footer.
        </p>
        <p>
          Per i diritti privacy consulta la <a href="/privacy">Privacy Policy</a>.
        </p>
      </article>
    </section>
  );
}
