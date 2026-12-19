import { requireAdminApi } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as {
    office_slug?: string;
    start_date?: string;
    end_date?: string;
    reason?: string;
  } | null;
  const start = String(body?.start_date ?? "");
  const end = String(body?.end_date ?? start);
  const reason = String(body?.reason ?? "").trim().slice(0, 160);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start) || !/^\d{4}-\d{2}-\d{2}$/.test(end) || !reason) {
    return Response.json({ error: "Indica date e motivo della chiusura." }, { status: 400 });
  }
  const office = String(body?.office_slug ?? "").trim() || null;
  await sql(
    "insert into closures (office_slug, start_date, end_date, reason) values ($1, $2::date, $3::date, $4)",
    [office, start, end, reason],
  );
  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!id) return Response.json({ error: "Chiusura mancante." }, { status: 400 });
  await sql("delete from closures where id = $1", [id]);
  return Response.json({ ok: true });
}
