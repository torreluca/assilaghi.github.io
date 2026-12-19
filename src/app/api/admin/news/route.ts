import { requireAdminApi } from "@/lib/auth";
import { sql } from "@/lib/db";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export async function POST(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const title = String(body?.title ?? "").trim().slice(0, 160);
  const excerpt = String(body?.excerpt ?? "").trim().slice(0, 400);
  const text = String(body?.body ?? "").trim().slice(0, 8000);
  const publishedOn = String(body?.published_on ?? "").slice(0, 10);
  if (!title || !excerpt || !text || !/^\d{4}-\d{2}-\d{2}$/.test(publishedOn)) {
    return Response.json({ error: "Compila titolo, estratto, testo e data." }, { status: 400 });
  }
  const slug = slugify(String(body?.slug || title));
  await sql(
    `insert into news (slug, title, excerpt, body, published_on, published)
     values ($1, $2, $3, $4, $5::date, $6)`,
    [slug, title, excerpt, text, publishedOn, body?.published !== false],
  );
  return Response.json({ ok: true });
}

export async function PUT(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const id = Number(body?.id);
  if (!id) return Response.json({ error: "Articolo mancante." }, { status: 400 });
  await sql(
    `update news set title = $2, excerpt = $3, body = $4, published_on = $5::date, published = $6, updated_at = now()
     where id = $1`,
    [
      id,
      String(body?.title ?? "").slice(0, 160),
      String(body?.excerpt ?? "").slice(0, 400),
      String(body?.body ?? "").slice(0, 8000),
      String(body?.published_on ?? "").slice(0, 10),
      Boolean(body?.published),
    ],
  );
  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!id) return Response.json({ error: "Articolo mancante." }, { status: 400 });
  await sql("delete from news where id = $1", [id]);
  return Response.json({ ok: true });
}
