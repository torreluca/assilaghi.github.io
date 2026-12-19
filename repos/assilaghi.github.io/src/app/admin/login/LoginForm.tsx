"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function LoginForm({ previewPassword }: { previewPassword: string | null }) {
  const router = useRouter();
  const params = useSearchParams();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!response.ok) {
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      setError(payload.error || "Accesso non riuscito.");
      setPending(false);
      return;
    }
    router.push(params.get("next") || "/admin");
    router.refresh();
  }

  return (
    <form className="form card" onSubmit={onSubmit}>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Accesso…" : "Entra"}
      </button>
      {error ? <p className="error" role="alert">{error}</p> : null}
      {previewPassword ? (
        <p className="muted">
          Anteprima locale: la password generata per questa macchina è <strong>{previewPassword}</strong>. Sul sito pubblicato
          l&apos;accesso usa la password generata dalla piattaforma e non viene mostrata qui.
        </p>
      ) : (
        <p className="muted">La password dell&apos;area riservata è quella generata per il sito pubblicato.</p>
      )}
    </form>
  );
}
