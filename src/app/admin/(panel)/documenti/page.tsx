import type { Metadata } from "next";
import { getDocs } from "@/lib/site";
import { DocumentManager } from "./DocumentManager";

export const metadata: Metadata = { title: "Documenti IVASS", robots: { index: false, follow: false } };

export default async function DocumentsPage() {
  const docs = await getDocs();
  return (
    <>
      <h1>Documenti precontrattuali</h1>
      <p className="muted">Carica i PDF del MUP Allegato 3 e Allegato 4. I visitatori li scaricano dalla pagina Trasparenza.</p>
      <DocumentManager docs={docs} />
    </>
  );
}
