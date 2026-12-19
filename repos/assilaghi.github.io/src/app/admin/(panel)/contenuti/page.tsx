import type { Metadata } from "next";
import { getSettings } from "@/lib/site";
import { ContentForm } from "./ContentForm";

export const metadata: Metadata = { title: "Contenuti", robots: { index: false, follow: false } };

export default async function ContentPage() {
  const settings = await getSettings();
  return (
    <>
      <h1>Home e Chi siamo</h1>
      <ContentForm initial={settings} />
    </>
  );
}
