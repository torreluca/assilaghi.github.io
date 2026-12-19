import { requireAdminApi } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function PUT(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as {
    id?: number;
    title?: string;
    audience?: string;
    summary?: string;
    body?: string;
    published?: boolean;
  } | null;
  if (!body?.id) return Response.json({ error: "Servizio mancante." }, { status: 400 });
  await sql(
    `update services
     set title = $2, audience = $3, summary = $4, body = $5, published = $6, updated_at = now()
     where id = $1`,
    [
      body.id,
      String(body.title ?? "").slice(0, 120),
      String(body.audience ?? "").slice(0, 80),
      String(body.summary ?? "").slice(0, 400),
      String(body.body ?? "").slice(0, 8000),
      Boolean(body.published),
    ],
  );
  return Response.json({ ok: true });
}
