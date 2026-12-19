import { sql } from "./db";
import {
  defaultDocs,
  defaultNews,
  defaultOffices,
  defaultServices,
  defaultSettings,
} from "./seed-data";

let ready: Promise<void> | null = null;

export function ensureReady(): Promise<void> {
  ready ??= seedIfEmpty().catch((error: unknown) => {
    ready = null;
    throw error;
  });
  return ready;
}

async function seedIfEmpty(): Promise<void> {
  const existing = await sql<{ id: number }>("select id from settings where id = 1");
  if (existing.length > 0) return;

  await sql("insert into settings (id, data) values (1, $1::jsonb) on conflict (id) do nothing", [
    JSON.stringify(defaultSettings),
  ]);

  for (const service of defaultServices) {
    await sql(
      `insert into services (slug, title, audience, summary, body, sort_order, published)
       values ($1, $2, $3, $4, $5, $6, true)
       on conflict (slug) do nothing`,
      [service.slug, service.title, service.audience, service.summary, service.body, service.sort_order],
    );
  }

  for (const office of defaultOffices) {
    await sql(
      `insert into offices (slug, name, address, city, cap, province, phone, whatsapp, hours, maps_query, sort_order)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11)
       on conflict (slug) do nothing`,
      [
        office.slug,
        office.name,
        office.address,
        office.city,
        office.cap,
        office.province,
        office.phone,
        office.whatsapp,
        JSON.stringify(office.hours),
        office.maps_query,
        office.sort_order,
      ],
    );
  }

  for (const item of defaultNews) {
    await sql(
      `insert into news (slug, title, excerpt, body, published_on, published)
       values ($1, $2, $3, $4, $5::date, true)
       on conflict (slug) do nothing`,
      [item.slug, item.title, item.excerpt, item.body, item.published_on],
    );
  }

  for (const doc of defaultDocs) {
    await sql(
      `insert into transparency_docs (slug, title, description)
       values ($1, $2, $3)
       on conflict (slug) do nothing`,
      [doc.slug, doc.title, doc.description],
    );
  }
}
