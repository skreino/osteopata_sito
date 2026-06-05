import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Bonfanti Osteopatia",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="section">
      <p className="kicker">Documento placeholder</p>
      <h1>Privacy Policy</h1>
      <p>
        Pagina dimostrativa da sostituire con il testo legale definitivo prima
        della pubblicazione ufficiale.
      </p>
      <div className="hero-actions">
        <Link className="button button-primary" href="/">
          Torna al sito
        </Link>
      </div>
    </main>
  );
}
