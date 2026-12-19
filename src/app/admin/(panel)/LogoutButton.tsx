"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      style={{ background: "none", border: 0, color: "white", textDecoration: "underline", cursor: "pointer", font: "inherit" }}
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        router.push("/admin/login");
        router.refresh();
      }}
    >
      Esci
    </button>
  );
}
