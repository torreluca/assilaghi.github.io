import type { Metadata } from "next";
import { getClosures, getOffices } from "@/lib/site";
import { ClosureManager, OfficeEditor } from "./OfficeEditors";

export const metadata: Metadata = { title: "Sedi", robots: { index: false, follow: false } };

export default async function AdminOfficesPage() {
  const [offices, closures] = await Promise.all([getOffices(), getClosures()]);
  return (
    <>
      <h1>Sedi, orari e chiusure</h1>
      {offices.map((office) => (
        <OfficeEditor key={office.id} office={office} />
      ))}
      <ClosureManager closures={closures} offices={offices.map((office) => ({ slug: office.slug, name: office.name }))} />
    </>
  );
}
