import { requireAdminApi } from "@/lib/auth";
import { sql } from "@/lib/db";

const STATUSES = new Set(["nuova", "in_lavorazione", "chiusa"]);

export async function PATCH(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as { id?: number; status?: string; notes?: string } | null;
  const id = Number(body?.id);
  const status = String(body?.status ?? "");
  if (!id || !STATUSES.has(status)) return Response.json({ error: "Richiesta non valida." }, { status: 400 });
  await sql("update contact_requests set status = $2, notes = $3 where id = $1", [
    id,
    status,
    String(body?.notes ?? "").slice(0, 1000),
  ]);
  return Response.json({ ok: true });
}
