import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminRequest } from "@/lib/auth";
import { LogoutButton } from "./LogoutButton";

export const dynamic = "force-dynamic";

const LINKS = [
  ["Panoramica", "/admin"],
  ["Impostazioni", "/admin/impostazioni"],
  ["Home e Chi siamo", "/admin/contenuti"],
  ["Servizi", "/admin/servizi"],
  ["Sedi e chiusure", "/admin/sedi"],
  ["Avvisi", "/admin/avvisi"],
  ["News", "/admin/news"],
  ["Documenti IVASS", "/admin/documenti"],
  ["Richieste", "/admin/richieste"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdminRequest())) redirect("/admin/login");
  return (
    <div className="admin-shell">
      <div className="admin-top">
        <div className="wrap">
          <strong>CMS Assilaghi</strong>
          <nav className="admin-nav" aria-label="Amministrazione">
            {LINKS.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            <Link href="/">Vedi il sito</Link>
            <LogoutButton />
          </nav>
        </div>
      </div>
      <div className="admin-main">
        <div className="wrap">{children}</div>
      </div>
    </div>
  );
}
