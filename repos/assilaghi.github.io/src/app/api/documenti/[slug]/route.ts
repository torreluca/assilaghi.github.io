import { ensureReady } from "@/lib/ready";
import { sql } from "@/lib/db";

type Props = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Props) {
  const { slug } = await params;
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) {
    return new Response("Documento non trovato", { status: 404 });
  }
  await ensureReady();
  const rows = await sql<{ filename: string | null; mime: string | null; content: Uint8Array | Buffer | null }>(
    "select filename, mime, content from transparency_docs where slug = $1",
    [slug],
  );
  const doc = rows[0];
  if (!doc?.content) return new Response("Documento non disponibile", { status: 404 });
  const bytes = doc.content instanceof Uint8Array ? doc.content : new Uint8Array(doc.content);
  const filename = (doc.filename || `${slug}.pdf`).replace(/[^\w.\-]+/g, "_");
  return new Response(Buffer.from(bytes), {
    headers: {
      "content-type": doc.mime || "application/pdf",
      "content-disposition": `attachment; filename="${filename}"`,
      "cache-control": "public, max-age=300",
    },
  });
}
