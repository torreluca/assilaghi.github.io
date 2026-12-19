import Link from "next/link";
import { ManageCookiesButton } from "./CookieBanner";
import type { Office, SiteSettings } from "@/lib/types";

export function Footer({ settings, offices }: { settings: SiteSettings; offices: Office[] }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <img src="/logo.png" alt="" width={92} height={82} />
          <h2>{settings.shortName}</h2>
          <p>{settings.legalName}</p>
          <p>Soggetto alla vigilanza dell&apos;IVASS</p>
        </div>
        <div>
          <h3>Sedi operative</h3>
          {offices.map((office) => (
            <p key={office.slug}>
              <strong>{office.name}</strong>
              <br />
              {office.address}, {office.cap} {office.city} ({office.province})
              <br />
              Tel. {office.phone}
            </p>
          ))}
          <p>
            PEC <a href={`mailto:${settings.pec}`}>{settings.pec}</a>
            <br />
            Email <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </p>
        </div>
        <div>
          <h3>Informazioni</h3>
          <p>
            <Link href="/trasparenza">Trasparenza IVASS</Link>
            <br />
            <Link href="/reclami">Reclami e Arbitro Assicurativo</Link>
            <br />
            <Link href="/privacy">Privacy Policy</Link>
            <br />
            <Link href="/cookie">Cookie Policy</Link>
          </p>
        </div>
      </div>
      <div className="wrap legal">
        <p>
          {settings.legalName}
          <br />
          Sede legale: {settings.legalAddress}
          <br />
          C.F. / P.IVA: {settings.vat} — P.IVA UE: {settings.vatEu}
          <br />
          Registro Imprese e CCIAA di {settings.cciaa} — REA {settings.rea}
          <br />
          Iscrizione RUI: Sezione {settings.ruiSection} — N. {settings.ruiNumber} — Data {settings.ruiDate}
          <br />
          Responsabile dell&apos;attività di intermediazione: {settings.responsibleName} — Sezione {settings.responsibleSection} — N.{" "}
          {settings.responsibleRui} — Data {settings.responsibleRuiDate}
          <br />
          Soggetto alla vigilanza dell&apos;IVASS. Estremi di iscrizione consultabili nel{" "}
          <a href={settings.ruiUrl} rel="noopener noreferrer" target="_blank">
            Registro Unico degli Intermediari
          </a>
          .
        </p>
        <div className="footer-links">
          <Link href="/trasparenza">Trasparenza IVASS</Link>
          <Link href="/reclami">Reclami</Link>
          <a href="https://www.arbitroassicurativo.org" rel="noopener noreferrer" target="_blank">
            Arbitro Assicurativo
          </a>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/cookie">Cookie Policy</Link>
          <ManageCookiesButton />
        </div>
      </div>
    </footer>
  );
}
