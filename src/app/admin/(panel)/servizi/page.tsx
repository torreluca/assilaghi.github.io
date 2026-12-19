import type { Metadata } from "next";
import { getServices } from "@/lib/site";
import { ServiceEditor } from "./ServiceEditor";

export const metadata: Metadata = { title: "Servizi", robots: { index: false, follow: false } };

export default async function AdminServicesPage() {
  const services = await getServices(true);
  return (
    <>
      <h1>Servizi</h1>
      {services.map((service) => (
        <ServiceEditor key={service.id} service={service} />
      ))}
    </>
  );
}
