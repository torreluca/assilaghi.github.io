import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, getSettings, paragraphs } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  return { title: service?.title ?? "Servizio", description: service?.summary };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const [service, settings] = await Promise.all([getService(slug), getSettings()]);
  if (!service) notFound();

  return (
    <>
      <section className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">{service.audience}</p>
          <h1>{service.title}</h1>
          <p className="lead">{service.summary}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          {paragraphs(service.body).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {service.slug === "auto-e-moto" ? (
            <p>
              Preventivatore pubblico IVASS:{" "}
              <a href={settings.preventivassUrl} target="_blank" rel="noopener noreferrer">
                www.preventivass.it
              </a>
            </p>
          ) : null}
          <p>
            <Link className="btn btn-primary" href="/contatti">
              Richiedi una consulenza
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
