import type { Metadata } from "next";
import { MapEmbed } from "@/components/MapEmbed";
import { OpenBadge } from "@/components/OpenBadge";
import { DAY_LABELS, formatSlots, telHref, whatsappHref } from "@/lib/hours";
import { getClosures, getOffices } from "@/lib/site";
import type { WeekHours } from "@/lib/types";

export const metadata: Metadata = {
  title: "Sedi e orari",
  description: "Sedi Assilaghi di Gavirate e Luino: indirizzi, orari, telefono, WhatsApp e indicazioni.",
};

const DAYS: (keyof WeekHours)[] = ["1", "2", "3", "4", "5", "6", "7"];

export default async function OfficesPage() {
  const [offices, closures] = await Promise.all([getOffices(), getClosures()]);
  return (
    <>
      <section className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Sedi</p>
          <h1>Gavirate e Luino</h1>
          <p className="lead">Lo stato aperto o chiuso è calcolato sull&apos;ora di Roma e sugli orari configurati per ciascuna sede.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          {offices.map((office) => (
            <article className="card" key={office.slug}>
              <OpenBadge office={office} closures={closures} />
              <h2>{office.name}</h2>
              <p>
                {office.address}
                <br />
                {office.cap} {office.city} ({office.province})
              </p>
              <table className="hours-table">
                <caption className="muted">Orari di apertura</caption>
                <tbody>
                  {DAYS.map((day) => (
                    <tr key={day}>
                      <th scope="row">{DAY_LABELS[day]}</th>
                      <td>{formatSlots(office.hours[day] ?? [])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="actions">
                <a className="btn btn-primary" href={telHref(office.phone)}>
                  Chiama {office.phone}
                </a>
                <a className="btn btn-secondary" href={whatsappHref(office.whatsapp)} target="_blank" rel="noopener noreferrer">
                  WhatsApp {office.whatsapp}
                </a>
              </div>
              <MapEmbed query={office.maps_query} title={`Mappa della sede di ${office.name}`} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
