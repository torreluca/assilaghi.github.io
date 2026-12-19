import type { Metadata } from "next";
import { getSettings } from "@/lib/site";
import { SettingsForm } from "./SettingsForm";

export const metadata: Metadata = { title: "Impostazioni", robots: { index: false, follow: false } };

export default async function SettingsPage() {
  const settings = await getSettings();
  return (
    <>
      <h1>Impostazioni e dati IVASS</h1>
      <p className="muted">Telefono, email, RUI e compagnie si aggiornano da qui e compaiono nel sito e nel footer.</p>
      <SettingsForm initial={settings} />
    </>
  );
}
