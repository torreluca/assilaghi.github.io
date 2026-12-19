import type { Closure, HourSlot, Office, WeekHours } from "./types";

const DAY_KEYS = ["7", "1", "2", "3", "4", "5", "6"] as const;

export const DAY_LABELS: Record<keyof WeekHours, string> = {
  "1": "Lunedì",
  "2": "Martedì",
  "3": "Mercoledì",
  "4": "Giovedì",
  "5": "Venerdì",
  "6": "Sabato",
  "7": "Domenica",
};

export type RomeNow = {
  date: string;
  weekday: keyof WeekHours;
  minutes: number;
  label: string;
};

export function romeNow(date = new Date()): RomeNow {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Rome",
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekdayMap: Record<string, keyof WeekHours> = {
    Mon: "1",
    Tue: "2",
    Wed: "3",
    Thu: "4",
    Fri: "5",
    Sat: "6",
    Sun: "7",
  };
  const weekday = weekdayMap[get("weekday")] ?? "1";
  const hour = Number(get("hour"));
  const minute = Number(get("minute"));
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    weekday,
    minutes: hour * 60 + minute,
    label: `${DAY_LABELS[weekday]} ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
  };
}

function toMinutes(value: string): number {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
}

export function formatSlots(slots: HourSlot[]): string {
  if (!slots.length) return "Chiuso";
  return slots.map((slot) => `${slot.start.replace(":", ".")}–${slot.end.replace(":", ".")}`).join(" / ");
}

export function isOfficeOpen(office: Office, closures: Closure[], now = romeNow()): boolean {
  const closed = closures.some((closure) => {
    const applies = !closure.office_slug || closure.office_slug === office.slug;
    return applies && closure.start_date <= now.date && closure.end_date >= now.date;
  });
  if (closed) return false;
  const slots = office.hours[now.weekday] ?? [];
  return slots.some((slot) => now.minutes >= toMinutes(slot.start) && now.minutes < toMinutes(slot.end));
}

export function closureReason(office: Office, closures: Closure[], now = romeNow()): string | null {
  const match = closures.find((closure) => {
    const applies = !closure.office_slug || closure.office_slug === office.slug;
    return applies && closure.start_date <= now.date && closure.end_date >= now.date;
  });
  return match?.reason ?? null;
}

export function digitsPhone(value: string): string {
  return value.replace(/\D/g, "");
}

export function telHref(phone: string): string {
  const digits = digitsPhone(phone);
  return digits.startsWith("39") ? `tel:+${digits}` : `tel:+39${digits}`;
}

export function whatsappHref(phone: string): string {
  const digits = digitsPhone(phone);
  const full = digits.startsWith("39") ? digits : `39${digits}`;
  return `https://wa.me/${full}`;
}

export function mapsHref(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export { DAY_KEYS };
