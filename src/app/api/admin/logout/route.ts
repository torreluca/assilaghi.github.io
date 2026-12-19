import { clearSessionCookie, sameOrigin } from "@/lib/auth";

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ error: "Richiesta non consentita." }, { status: 403 });
  }
  return Response.json({ ok: true }, { headers: { "set-cookie": clearSessionCookie() } });
}
