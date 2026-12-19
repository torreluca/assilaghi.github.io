import type { Metadata } from "next";
import { getRequests } from "@/lib/site";
import { RequestList } from "./RequestList";

export const metadata: Metadata = { title: "Richieste", robots: { index: false, follow: false } };

export default async function RequestsPage() {
  const requests = await getRequests();
  return (
    <>
      <h1>Richieste di consulenza</h1>
      <RequestList requests={requests} />
    </>
  );
}
