import { requireAdminApi } from "@/lib/auth";
import { sql } from "@/lib/db";
import type { WeekHours } from "@/lib/types";

export async function PUT(request: Request) {
  const denied = await requireAdminApi(request);
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as {
    id?: number;
    name?: string;
    address?: string;
    city?: string;
    cap?: string;
    province?: string;
    phone?: string;
    whatsapp?: string;
    maps_query?: string;
    hours?: WeekHours;
  } | null;
  if (!body?.id || !body.hours) return Response.json({ error: "Sede mancante." }, { status: 400 });
  await sql(
    `update offices
     set name = $2, address = $3, city = $4, cap = $5, province = $6, phone = $7, whatsapp = $8,
         maps_query = $9, hours = $10::jsonb, updated_at = now()
     where id = $1`,
    [
      body.id,
      String(body.name ?? "").slice(0, 80),
      String(body.address ?? "").slice(0, 160),
      String(body.city ?? "").slice(0, 80),
      String(body.cap ?? "").slice(0, 10),
      String(body.province ?? "").slice(0, 4),
      String(body.phone ?? "").slice(0, 40),
      String(body.whatsapp ?? "").slice(0, 40),
      String(body.maps_query ?? "").slice(0, 200),
      JSON.stringify(body.hours),
    ],
  );
  return Response.json({ ok: true });
}
