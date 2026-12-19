"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { DAY_LABELS } from "@/lib/hours";
import type { Closure, Office, WeekHours } from "@/lib/types";

const DAYS: (keyof WeekHours)[] = ["1", "2", "3", "4", "5", "6", "7"];

export function OfficeEditor({ office }: { office: Office }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const hours = {} as WeekHours;
    for (const day of DAYS) {
      const start = String(data.get(`${day}-start`) ?? "");
      const end = String(data.get(`${day}-end`) ?? "");
      const start2 = String(data.get(`${day}-start2`) ?? "");
      const end2 = String(data.get(`${day}-end2`) ?? "");
      hours[day] = [];
      if (start && end) hours[day].push({ start, end });
      if (start2 && end2) hours[day].push({ start: start2, end: end2 });
    }
    const response = await fetch("/api/admin/offices", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id: office.id,
        name: data.get("name"),
        address: data.get("address"),
        city: data.get("city"),
        cap: data.get("cap"),
        province: data.get("province"),
        phone: data.get("phone"),
        whatsapp: data.get("whatsapp"),
        maps_query: data.get("maps_query"),
        hours,
      }),
    });
    setMessage(response.ok ? "Sede aggiornata." : "Salvataggio non riuscito.");
    router.refresh();
  }

  return (
    <form className="form admin-card" onSubmit={onSubmit}>
      <h2>{office.name}</h2>
      <div className="grid-2">
        <label>Nome<input name="name" defaultValue={office.name} required /></label>
        <label>Indirizzo<input name="address" defaultValue={office.address} required /></label>
        <label>CAP<input name="cap" defaultValue={office.cap} required /></label>
        <label>Città<input name="city" defaultValue={office.city} required /></label>
        <label>Provincia<input name="province" defaultValue={office.province} required /></label>
        <label>Telefono<input name="phone" defaultValue={office.phone} required /></label>
        <label>WhatsApp<input name="whatsapp" defaultValue={office.whatsapp} required /></label>
        <label>Ricerca mappe<input name="maps_query" defaultValue={office.maps_query} required /></label>
      </div>
      <h3>Orari</h3>
      {DAYS.map((day) => (
        <div className="grid-2" key={day}>
          <label>
            {DAY_LABELS[day]} mattina o fascia unica
            <div className="grid-2">
              <input name={`${day}-start`} type="time" defaultValue={office.hours[day]?.[0]?.start ?? ""} />
              <input name={`${day}-end`} type="time" defaultValue={office.hours[day]?.[0]?.end ?? ""} />
            </div>
          </label>
          <label>
            Seconda fascia
            <div className="grid-2">
              <input name={`${day}-start2`} type="time" defaultValue={office.hours[day]?.[1]?.start ?? ""} />
              <input name={`${day}-end2`} type="time" defaultValue={office.hours[day]?.[1]?.end ?? ""} />
            </div>
          </label>
        </div>
      ))}
      <button className="btn btn-primary" type="submit">Salva sede</button>
      {message ? <p role="status">{message}</p> : null}
    </form>
  );
}

export function ClosureManager({
  closures,
  offices,
}: {
  closures: Closure[];
  offices: { slug: string; name: string }[];
}) {
  const router = useRouter();

  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    await fetch("/api/admin/closures", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        office_slug: data.get("office_slug"),
        start_date: data.get("start_date"),
        end_date: data.get("end_date") || data.get("start_date"),
        reason: data.get("reason"),
      }),
    });
    event.currentTarget.reset();
    router.refresh();
  }

  return (
    <section className="admin-card">
      <h2>Chiusure straordinarie</h2>
      <form className="form" onSubmit={add}>
        <label>
          Sede
          <select name="office_slug" defaultValue="">
            <option value="">Entrambe</option>
            {offices.map((office) => (
              <option key={office.slug} value={office.slug}>{office.name}</option>
            ))}
          </select>
        </label>
        <div className="grid-2">
          <label>Dal<input name="start_date" type="date" required /></label>
          <label>Al<input name="end_date" type="date" /></label>
        </div>
        <label>Motivo<input name="reason" required placeholder="Festività" /></label>
        <button className="btn btn-primary" type="submit">Aggiungi chiusura</button>
      </form>
      <ul>
        {closures.map((closure) => (
          <li key={closure.id}>
            {closure.start_date} – {closure.end_date}: {closure.reason} ({closure.office_slug || "entrambe"}){" "}
            <button
              type="button"
              onClick={async () => {
                await fetch(`/api/admin/closures?id=${closure.id}`, { method: "DELETE" });
                router.refresh();
              }}
            >
              Elimina
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
