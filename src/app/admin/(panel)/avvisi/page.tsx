import type { Metadata } from "next";
import { getNotices } from "@/lib/site";
import { NoticeManager } from "./NoticeManager";

export const metadata: Metadata = { title: "Avvisi", robots: { index: false, follow: false } };

export default async function NoticesPage() {
  const notices = await getNotices(false);
  return (
    <>
      <h1>Avvisi e chiusure in evidenza</h1>
      <p className="muted">Gli avvisi attivi, nel periodo indicato, compaiono nella barra in cima al sito.</p>
      <NoticeManager notices={notices} />
    </>
  );
}
