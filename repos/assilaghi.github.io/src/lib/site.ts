import { ensureReady } from "./ready";
import { sql } from "./db";
import { defaultSettings } from "./seed-data";
import type {
  Closure,
  ContactRequest,
  NewsItem,
  Notice,
  Office,
  Service,
  SiteData,
  SiteSettings,
  TransparencyDoc,
} from "./types";

function asDate(value: unknown): string | null {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

function asIso(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  return String(value ?? "");
}

export async function getSettings(): Promise<SiteSettings> {
  await ensureReady();
  const rows = await sql<{ data: SiteSettings | string }>("select data from settings where id = 1");
  const raw = rows[0]?.data;
  if (!raw) return defaultSettings;
  const parsed = typeof raw === "string" ? (JSON.parse(raw) as SiteSettings) : raw;
  return { ...defaultSettings, ...parsed };
}

export async function getServices(includeDrafts = false): Promise<Service[]> {
  await ensureReady();
  const rows = await sql<Service>(
    `select id, slug, title, audience, summary, body, sort_order, published
     from services
     ${includeDrafts ? "" : "where published = true"}
     order by sort_order, id`,
  );
  return rows;
}

export async function getService(slug: string): Promise<Service | null> {
  await ensureReady();
  const rows = await sql<Service>(
    `select id, slug, title, audience, summary, body, sort_order, published
     from services where slug = $1 and published = true`,
    [slug],
  );
  return rows[0] ?? null;
}

export async function getOffices(): Promise<Office[]> {
  await ensureReady();
  return sql<Office>(
    `select id, slug, name, address, city, cap, province, phone, whatsapp, hours, maps_query, sort_order
     from offices order by sort_order, id`,
  );
}

export async function getClosures(): Promise<Closure[]> {
  await ensureReady();
  const rows = await sql<Closure>(
    "select id, office_slug, start_date, end_date, reason from closures order by start_date desc, id desc",
  );
  return rows.map((row) => ({
    ...row,
    start_date: asDate(row.start_date) ?? "",
    end_date: asDate(row.end_date) ?? "",
  }));
}

export async function getNotices(onlyActive = true): Promise<Notice[]> {
  await ensureReady();
  const rows = await sql<Notice>(
    `select id, message, active, starts_on, ends_on from notices order by id desc`,
  );
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome" }).format(new Date());
  return rows
    .map((row) => ({
      ...row,
      starts_on: asDate(row.starts_on),
      ends_on: asDate(row.ends_on),
    }))
    .filter((row) => {
      if (!onlyActive) return true;
      if (!row.active) return false;
      if (row.starts_on && row.starts_on > today) return false;
      if (row.ends_on && row.ends_on < today) return false;
      return true;
    });
}

export async function getNews(includeDrafts = false): Promise<NewsItem[]> {
  await ensureReady();
  const rows = await sql<NewsItem>(
    `select id, slug, title, excerpt, body, published_on, published
     from news
     ${includeDrafts ? "" : "where published = true"}
     order by published_on desc, id desc`,
  );
  return rows.map((row) => ({ ...row, published_on: asDate(row.published_on) ?? "" }));
}

export async function getNewsItem(slug: string): Promise<NewsItem | null> {
  await ensureReady();
  const rows = await sql<NewsItem>(
    `select id, slug, title, excerpt, body, published_on, published
     from news where slug = $1 and published = true`,
    [slug],
  );
  const row = rows[0];
  return row ? { ...row, published_on: asDate(row.published_on) ?? "" } : null;
}

export async function getDocs(): Promise<TransparencyDoc[]> {
  await ensureReady();
  const rows = await sql<TransparencyDoc & { updated_at: unknown }>(
    `select id, slug, title, description, filename, mime, updated_at,
            (content is not null) as has_file
     from transparency_docs order by id`,
  );
  return rows.map((row) => ({ ...row, updated_at: asIso(row.updated_at) }));
}

export async function getSite(): Promise<SiteData> {
  const [settings, services, offices, closures, notices, news, docs] = await Promise.all([
    getSettings(),
    getServices(),
    getOffices(),
    getClosures(),
    getNotices(true),
    getNews(),
    getDocs(),
  ]);
  return { settings, services, offices, closures, notices, news, docs };
}

export async function getRequests(): Promise<ContactRequest[]> {
  await ensureReady();
  const rows = await sql<ContactRequest & { created_at: unknown }>(
    `select id, created_at, first_name, last_name, email, phone, office, service, message,
            privacy_accepted, status, notes
     from contact_requests order by created_at desc, id desc`,
  );
  return rows.map((row) => ({ ...row, created_at: asIso(row.created_at) }));
}

export function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function formatItalianDate(value: string): string {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Rome",
  }).format(date);
}
