import { ensureReady } from "@/lib/ready";
import { sql } from "@/lib/db";
import { sameOrigin } from "@/lib/auth";

function clean(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ error: "Richiesta non consentita." }, { status: 403 });
  }
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Dati non validi." }, { status: 400 });
  if (clean(body.website, 80)) {
    return Response.json({ ok: true });
  }

  const firstName = clean(body.firstName, 80);
  const lastName = clean(body.lastName, 80);
  const email = clean(body.email, 120).toLowerCase();
  const phone = clean(body.phone, 40);
  const office = clean(body.office, 40);
  const service = clean(body.service, 80);
  const message = String(body.message ?? "").trim().slice(0, 2000);
  const privacy = body.privacy === true;

  if (!firstName || !lastName || !email || !phone || !office || !service || message.length < 10) {
    return Response.json({ error: "Compila tutti i campi. Il messaggio deve contenere almeno 10 caratteri." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Inserisci un indirizzo email valido." }, { status: 400 });
  }
  if (!privacy) {
    return Response.json({ error: "Per inviare la richiesta è necessario il consenso privacy." }, { status: 400 });
  }

  await ensureReady();
  const recent = await sql<{ count: string }>(
    `select count(*)::text as count from contact_requests
     where email = $1 and created_at > now() - interval '1 hour'`,
    [email],
  );
  if (Number(recent[0]?.count ?? 0) >= 5) {
    return Response.json({ error: "Hai già inviato diverse richieste. Riprova più tardi." }, { status: 429 });
  }

  await sql(
    `insert into contact_requests
      (first_name, last_name, email, phone, office, service, message, privacy_accepted)
     values ($1, $2, $3, $4, $5, $6, $7, true)`,
    [firstName, lastName, email, phone, office, service, message],
  );

  return Response.json({ ok: true });
}
