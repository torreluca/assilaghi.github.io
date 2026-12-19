import { requireAdminApi } from "@/lib/auth";
import { sql } from "@/lib/db";
import { ensureReady } from "@/lib/ready";
import { defaultSettings } from "@/lib/seed-data";
import type { SiteSettings } from "@/lib/types";

export async function PUT(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as Partial<SiteSettings> | null;
  if (!body) return Response.json({ error: "Dati non validi." }, { status: 400 });
  await ensureReady();
  const currentRows = await sql<{ data: SiteSettings }>("select data from settings where id = 1");
  const current = { ...defaultSettings, ...(currentRows[0]?.data ?? {}) };
  const next: SiteSettings = {
    ...current,
    ...body,
    companies: Array.isArray(body.companies) ? body.companies.map(String).filter(Boolean) : current.companies,
    team: Array.isArray(body.team) ? body.team : current.team,
    why: Array.isArray(body.why) ? body.why : current.why,
  };
  await sql("update settings set data = $1::jsonb, updated_at = now() where id = 1", [JSON.stringify(next)]);
  return Response.json({ ok: true });
}
