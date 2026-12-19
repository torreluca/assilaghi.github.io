"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteSettings } from "@/lib/types";

export function ContentForm({ initial }: { initial: SiteSettings }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const team = [0, 1].map((index) => ({
      name: String(data.get(`teamName${index}`) ?? ""),
      role: String(data.get(`teamRole${index}`) ?? ""),
      bio: String(data.get(`teamBio${index}`) ?? ""),
    })).filter((member) => member.name);
    const why = [0, 1, 2].map((index) => ({
      title: String(data.get(`whyTitle${index}`) ?? ""),
      text: String(data.get(`whyText${index}`) ?? ""),
    })).filter((item) => item.title);
    const response = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...initial,
        homeEyebrow: data.get("homeEyebrow"),
        homeTitle: data.get("homeTitle"),
        homeLead: data.get("homeLead"),
        aboutTitle: data.get("aboutTitle"),
        aboutLead: data.get("aboutLead"),
        aboutStory: data.get("aboutStory"),
        aboutTerritory: data.get("aboutTerritory"),
        team,
        why,
      }),
    });
    setMessage(response.ok ? "Contenuti aggiornati." : "Salvataggio non riuscito.");
    router.refresh();
  }

  return (
    <form className="form admin-card" onSubmit={onSubmit}>
      <h2>Home</h2>
      <label>Occhiello<input name="homeEyebrow" defaultValue={initial.homeEyebrow} /></label>
      <label>Titolo<input name="homeTitle" defaultValue={initial.homeTitle} /></label>
      <label>Testo<textarea name="homeLead" defaultValue={initial.homeLead} /></label>
      <h2>Chi siamo</h2>
      <label>Titolo<input name="aboutTitle" defaultValue={initial.aboutTitle} /></label>
      <label>Introduzione<textarea name="aboutLead" defaultValue={initial.aboutLead} /></label>
      <label>Storia<textarea name="aboutStory" defaultValue={initial.aboutStory} /></label>
      <label>Territorio<textarea name="aboutTerritory" defaultValue={initial.aboutTerritory} /></label>
      <h2>Team</h2>
      {[0, 1].map((index) => (
        <div className="stack" key={index}>
          <label>Nome<input name={`teamName${index}`} defaultValue={initial.team[index]?.name ?? ""} /></label>
          <label>Ruolo<input name={`teamRole${index}`} defaultValue={initial.team[index]?.role ?? ""} /></label>
          <label>Biografia<textarea name={`teamBio${index}`} defaultValue={initial.team[index]?.bio ?? ""} /></label>
        </div>
      ))}
      <h2>Perché scegliere Assilaghi</h2>
      {[0, 1, 2].map((index) => (
        <div className="stack" key={index}>
          <label>Titolo<input name={`whyTitle${index}`} defaultValue={initial.why[index]?.title ?? ""} /></label>
          <label>Testo<textarea name={`whyText${index}`} defaultValue={initial.why[index]?.text ?? ""} /></label>
        </div>
      ))}
      <button className="btn btn-primary" type="submit">Salva contenuti</button>
      {message ? <p role="status">{message}</p> : null}
    </form>
  );
}
