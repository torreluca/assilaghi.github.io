import { createSessionToken, passwordMatches, sameOrigin, sessionCookie } from "@/lib/auth";

const attempts = new Map<string, { count: number; reset: number }>();

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ error: "Richiesta non consentita." }, { status: 403 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "locale";
  const now = Date.now();
  const current = attempts.get(ip);
  if (current && current.reset > now && current.count >= 8) {
    return Response.json({ error: "Troppi tentativi. Riprova tra qualche minuto." }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as { password?: string } | null;
  const password = String(body?.password ?? "");
  const ok = password.length > 0 && (await passwordMatches(password));
  if (!ok) {
    const next = current && current.reset > now ? current : { count: 0, reset: now + 10 * 60 * 1000 };
    next.count += 1;
    attempts.set(ip, next);
    return Response.json({ error: "Password non corretta." }, { status: 401 });
  }

  attempts.delete(ip);
  const token = await createSessionToken();
  return Response.json(
    { ok: true },
    { headers: { "set-cookie": sessionCookie(token), "cache-control": "no-store" } },
  );
}
