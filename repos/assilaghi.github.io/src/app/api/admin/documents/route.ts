import { requireAdminApi } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const form = await request.formData();
  const slug = String(form.get("slug") ?? "");
  const file = form.get("file");
  if (!/^[a-z0-9-]{1,80}$/.test(slug) || !(file instanceof File)) {
    return Response.json({ error: "Seleziona un documento PDF." }, { status: 400 });
  }
  if (file.size > 8 * 1024 * 1024) {
    return Response.json({ error: "Il file supera gli 8 MB." }, { status: 400 });
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.subarray(0, 4).toString() !== "%PDF") {
    return Response.json({ error: "Sono ammessi solo file PDF." }, { status: 400 });
  }
  const filename = file.name.replace(/[^\w.\-]+/g, "_").slice(0, 120) || `${slug}.pdf`;
  await sql(
    `update transparency_docs
     set filename = $2, mime = 'application/pdf', content = $3, updated_at = now()
     where slug = $1`,
    [slug, filename, buffer],
  );
  return Response.json({ ok: true });
}
