"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteSettings } from "@/lib/types";

export function SettingsForm({ initial }: { initial: SiteSettings }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...initial,
        legalName: data.get("legalName"),
        legalAddress: data.get("legalAddress"),
        vat: data.get("vat"),
        vatEu: data.get("vatEu"),
        cciaa: data.get("cciaa"),
        rea: data.get("rea"),
        ruiSection: data.get("ruiSection"),
        ruiNumber: data.get("ruiNumber"),
        ruiDate: data.get("ruiDate"),
        responsibleName: data.get("responsibleName"),
        responsibleRui: data.get("responsibleRui"),
        responsibleRuiDate: data.get("responsibleRuiDate"),
        partnerName: data.get("partnerName"),
        pec: data.get("pec"),
        email: data.get("email"),
        claimsAddress: data.get("claimsAddress"),
        companies: String(data.get("companies") ?? "")
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
      }),
    });
    setMessage(response.ok ? "Dati societari aggiornati." : "Salvataggio non riuscito.");
    router.refresh();
  }

  return (
    <form className="form admin-card" onSubmit={onSubmit}>
      <label>Ragione sociale<input name="legalName" defaultValue={initial.legalName} required /></label>
      <label>Sede legale<input name="legalAddress" defaultValue={initial.legalAddress} required /></label>
      <div className="grid-2">
        <label>P.IVA / C.F.<input name="vat" defaultValue={initial.vat} required /></label>
        <label>P.IVA UE<input name="vatEu" defaultValue={initial.vatEu} required /></label>
      </div>
      <div className="grid-2">
        <label>CCIAA<input name="cciaa" defaultValue={initial.cciaa} required /></label>
        <label>REA<input name="rea" defaultValue={initial.rea} required /></label>
      </div>
      <div className="grid-3">
        <label>Sezione RUI società<input name="ruiSection" defaultValue={initial.ruiSection} required /></label>
        <label>Numero RUI società<input name="ruiNumber" defaultValue={initial.ruiNumber} required /></label>
        <label>Data iscrizione<input name="ruiDate" defaultValue={initial.ruiDate} required /></label>
      </div>
      <div className="grid-3">
        <label>Responsabile<input name="responsibleName" defaultValue={initial.responsibleName} required /></label>
        <label>RUI responsabile<input name="responsibleRui" defaultValue={initial.responsibleRui} required /></label>
        <label>Data RUI responsabile<input name="responsibleRuiDate" defaultValue={initial.responsibleRuiDate} required /></label>
      </div>
      <label>Socia accomandataria<input name="partnerName" defaultValue={initial.partnerName} required /></label>
      <div className="grid-2">
        <label>PEC<input name="pec" type="email" defaultValue={initial.pec} required /></label>
        <label>Email<input name="email" type="email" defaultValue={initial.email} required /></label>
      </div>
      <label>Indirizzo reclami<input name="claimsAddress" defaultValue={initial.claimsAddress} required /></label>
      <label>
        Compagnie mandatarie, una per riga
        <textarea name="companies" defaultValue={initial.companies.join("\n")} />
      </label>
      <button className="btn btn-primary" type="submit">Salva dati societari</button>
      {message ? <p role="status">{message}</p> : null}
    </form>
  );
}
