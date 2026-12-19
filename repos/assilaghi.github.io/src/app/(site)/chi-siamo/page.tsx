import type { Metadata } from "next";
import { getSettings, paragraphs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chi siamo",
  description: "Storia di Assilaghi dal 2007, Luca Torre, Eleonora Torre e le sedi di Gavirate e Luino.",
};

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Chi siamo</p>
          <h1>{settings.aboutTitle}</h1>
          <p className="lead">{settings.aboutLead}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <div className="prose">
            {paragraphs(settings.aboutStory).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="card">
            <h2>Il territorio</h2>
            {paragraphs(settings.aboutTerritory).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Le persone</p>
            <h2>Il team</h2>
          </div>
          <div className="grid-2">
            {settings.team.map((member) => (
              <article className="card" key={member.name}>
                <h3>{member.name}</h3>
                <p>
                  <strong>{member.role}</strong>
                </p>
                <p>{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
