import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { cookies } from "next/headers";
import { sql } from "./db";
import { ensureReady } from "./ready";

const COOKIE = "assilaghi_admin";
const MAX_AGE_SEC = 60 * 60 * 12;

function published(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

async function kvGet(key: string): Promise<string | null> {
  await ensureReady();
  const rows = await sql<{ value: string }>("select value from app_kv where key = $1", [key]);
  return rows[0]?.value ?? null;
}

async function kvSet(key: string, value: string): Promise<void> {
  await sql(
    `insert into app_kv (key, value) values ($1, $2)
     on conflict (key) do update set value = excluded.value`,
    [key, value],
  );
}

export async function sessionSecret(): Promise<string> {
  const existing = await kvGet("session_secret");
  if (existing) return existing;
  const created = randomBytes(32).toString("hex");
  await kvSet("session_secret", created);
  return (await kvGet("session_secret")) ?? created;
}

export async function adminPassword(): Promise<string | null> {
  const fromEnv = process.env.ASSILAGHI_ADMIN_PASSWORD?.trim() ?? "";
  if (fromEnv) return fromEnv;
  if (published()) return null;
  try {
    const stored = (await readFile(".local-admin-secret", "utf8")).trim();
    if (stored) return stored;
  } catch {
    // first local start
  }
  const generated = randomBytes(9).toString("base64url");
  await writeFile(".local-admin-secret", generated, { mode: 0o600 });
  await mkdir(".pglite", { recursive: true }).catch(() => undefined);
  return generated;
}

export async function localPreviewPassword(): Promise<string | null> {
  if (published() || process.env.ASSILAGHI_ADMIN_PASSWORD?.trim()) return null;
  return adminPassword();
}

function sign(secret: string, payload: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function passwordMatches(candidate: string): Promise<boolean> {
  const expected = await adminPassword();
  if (!expected) return false;
  const left = createHmac("sha256", "assilaghi-admin").update(candidate).digest();
  const right = createHmac("sha256", "assilaghi-admin").update(expected).digest();
  return timingSafeEqual(left, right);
}

export async function createSessionToken(): Promise<string> {
  const secret = await sessionSecret();
  const exp = String(Date.now() + MAX_AGE_SEC * 1000);
  return `${exp}.${sign(secret, exp)}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [exp, signature] = token.split(".");
  if (!exp || !signature) return false;
  if (Number(exp) < Date.now()) return false;
  const secret = await sessionSecret();
  return safeEqual(signature, sign(secret, exp));
}

export async function isAdminRequest(): Promise<boolean> {
  const jar = await cookies();
  return verifySessionToken(jar.get(COOKIE)?.value);
}

export function sessionCookie(token: string): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE_SEC}${secure}`;
}

export function clearSessionCookie(): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}

export function sameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = request.headers.get("origin");
  return Boolean(origin && origin !== "null");
}

export async function requireAdminApi(request: Request): Promise<Response | null> {
  if (!sameOrigin(request) && request.method !== "GET") {
    return Response.json({ error: "Richiesta non consentita." }, { status: 403 });
  }
  const cookie = request.headers.get("cookie") ?? "";
  const token = cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
  if (!(await verifySessionToken(token))) {
    return Response.json({ error: "Accesso riservato." }, { status: 401 });
  }
  return null;
}
