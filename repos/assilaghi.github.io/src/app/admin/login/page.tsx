import type { Metadata } from "next";
import { Suspense } from "react";
import { localPreviewPassword } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Accesso amministrazione", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const preview = await localPreviewPassword();
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 520 }}>
        <p className="eyebrow">Area riservata</p>
        <h1>Accesso al CMS</h1>
        <p>Il sito pubblico resta visibile a tutti. Questa pagina serve solo alla gestione dei contenuti.</p>
        <Suspense fallback={<p>Caricamento…</p>}>
          <LoginForm previewPassword={preview} />
        </Suspense>
      </div>
    </section>
  );
}
