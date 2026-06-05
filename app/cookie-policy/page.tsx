import Link from "next/link";

export const metadata = {
  title: "Cookie Policy | Bonfanti Osteopatia",
};

export default function CookiePolicyPage() {
  return (
    <main className="section">
      <p className="kicker">Documento placeholder</p>
      <h1>Cookie Policy</h1>
      <p>
        Pagina dimostrativa da sostituire con il testo legale definitivo e la
        configurazione cookie reale.
      </p>
      <div className="hero-actions">
        <Link className="button button-primary" href="/">
          Torna al sito
        </Link>
      </div>
    </main>
  );
}
