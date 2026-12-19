"use client";

import { useEffect, useState } from "react";
import { closureReason, isOfficeOpen, romeNow } from "@/lib/hours";
import type { Closure, Office } from "@/lib/types";

export function OpenBadge({ office, closures }: { office: Office; closures: Closure[] }) {
  const [now, setNow] = useState(() => romeNow());

  useEffect(() => {
    const tick = () => setNow(romeNow());
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  const open = isOfficeOpen(office, closures, now);
  const reason = closureReason(office, closures, now);

  return (
    <span className={`badge ${open ? "badge-open" : "badge-closed"}`}>
      <span className="badge-dot" aria-hidden="true" />
      {office.name}: {open ? "Aperto ora" : "Chiuso"}
      {reason ? ` · ${reason}` : ""}
    </span>
  );
}
