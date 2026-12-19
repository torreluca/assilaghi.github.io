import { requireAdminApi } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as {
    message?: string;
    active?: boolean;
    starts_on?: string;
    ends_on?: string;
  } | null;
  const message = String(body?.message ?? "").trim().slice(0, 400);
  if (!message) return Response.json({ error: "Scrivi il testo dell'avviso." }, { status: 400 });
  await sql(
    `insert into notices (message, active, starts_on, ends_on)
     values ($1, $2, $3::date, $4::date)`,
    [message, body?.active !== false, body?.starts_on || null, body?.ends_on || null],
  );
  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!id) return Response.json({ error: "Avviso mancante." }, { status: 400 });
  await sql("delete from notices where id = $1", [id]);
  return Response.json({ ok: true });
}
