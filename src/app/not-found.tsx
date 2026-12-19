import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1>Pagina non trovata</h1>
        <p>La pagina richiesta non esiste o è stata spostata.</p>
        <p>
          <Link className="btn btn-primary" href="/">
            Torna alla home
          </Link>
        </p>
      </div>
    </section>
  );
}
