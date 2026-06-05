const whatsappUrl = "https://wa.me/393407974751";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Via+Italia+197+Busnago+MB";
const mapEmbedUrl =
  "https://www.google.com/maps?q=Via%20Italia%20197%2C%20Busnago%20MB&output=embed";
const facebookUrl =
  "https://www.facebook.com/bonfantiosteopatia/?locale=it_IT";
const instagramUrl = "https://www.instagram.com/bonfanti_osteopatia/";

const treatments = [
  "Mal di schiena",
  "Cervicalgia",
  "Tensioni muscolari",
  "Sciatalgia",
  "Postura",
  "Recupero sportivo",
];

const approach = [
  {
    title: "Valutazione",
    text: "Si parte da sintomi, movimento e abitudini quotidiane.",
  },
  {
    title: "Trattamento",
    text: "Tecniche manuali scelte in base alla persona e alla risposta del corpo.",
  },
  {
    title: "Continuita",
    text: "Indicazioni semplici per accompagnare il recupero fuori dallo studio.",
  },
];

const reviews = [
  {
    name: "Marta R.",
    text: "Ambiente ordinato e tranquillo. La visita e stata chiara, senza fretta, con spiegazioni comprensibili.",
  },
  {
    name: "Luca P.",
    text: "Mi sono sentito ascoltato. Ho apprezzato l'approccio concreto e la cura nei dettagli.",
  },
  {
    name: "Elena S.",
    text: "Studio facile da raggiungere e trattamento molto professionale. Esperienza positiva.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#">
          Bonfanti Osteopatia
        </a>
        <nav aria-label="Navigazione principale">
          <a href="#trattamenti">Trattamenti</a>
          <a href="#approccio">Approccio</a>
          <a href="#dove-siamo">Dove siamo</a>
          <a className="nav-cta" href={whatsappUrl}>
            Prenota
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=1800&q=85"
            alt=""
          />
        </div>
        <div className="hero-content">
          <p className="kicker">Osteopata a Busnago</p>
          <h1>Muoversi meglio, con un approccio manuale e preciso.</h1>
          <p>
            Trattamenti osteopatici per dolore, rigidita, postura e recupero
            funzionale. Uno studio essenziale, calmo, costruito attorno
            all'ascolto della persona.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={whatsappUrl}>
              Prenota su WhatsApp
            </a>
            <a className="button button-ghost" href="#dove-siamo">
              Trova lo studio
            </a>
          </div>
        </div>
      </section>

      <section className="marquee" aria-label="Informazioni studio">
        <span>Busnago MB</span>
        <span>Centro Commerciale Il Globo</span>
        <span>Via Italia 197</span>
        <span>Prenotazione via WhatsApp</span>
      </section>

      <section id="trattamenti" className="section split-section">
        <div>
          <p className="kicker">Trattamenti</p>
          <h2>Un supporto quando il corpo perde liberta.</h2>
        </div>
        <div className="treatment-list">
          {treatments.map((item) => (
            <article key={item}>
              <h3>{item}</h3>
              <p>
                Valutazione manuale e lavoro sul movimento, senza promesse
                forzate o linguaggio complicato.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="approccio" className="section muted">
        <div className="section-heading">
          <p className="kicker">Approccio</p>
          <h2>Prima si ascolta. Poi si lavora con precisione.</h2>
        </div>
        <div className="approach-grid">
          {approach.map((item, index) => (
            <article key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="image-band">
        <img
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=82"
          alt="Dettaglio di uno studio sanitario luminoso e ordinato"
        />
        <div>
          <p className="kicker">Studio</p>
          <h2>Un ambiente sobrio, accogliente, pensato per sentirsi a proprio agio.</h2>
        </div>
      </section>

      <section className="section reviews">
        <div className="section-heading">
          <p className="kicker">Fiducia</p>
          <h2>Recensioni demo, da sostituire con testimonianze reali.</h2>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article key={review.name}>
              <p>"{review.text}"</p>
              <strong>{review.name}</strong>
            </article>
          ))}
        </div>
      </section>

      <section id="dove-siamo" className="section location muted">
        <div className="location-copy">
          <p className="kicker">Dove siamo</p>
          <h2>Studio a Busnago, dentro il Centro Commerciale Il Globo.</h2>
          <p>
            Via Italia 197, Busnago MB. Ingresso 1, accanto alla banca Intesa
            Sanpaolo, secondo piano, ufficio numero 25.
          </p>
          <a href={mapsUrl} target="_blank" rel="noreferrer">
            Apri navigatore →
          </a>
        </div>
        <iframe
          title="Mappa Bonfanti Osteopatia a Busnago"
          src={mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <section className="booking">
        <p className="kicker">Prenotazione</p>
        <h2>Scrivi su WhatsApp e concorda giorno e orario.</h2>
        <div>
          <a className="button button-primary" href={whatsappUrl}>
            Prenota una visita
          </a>
          <a className="phone" href="tel:+393407974751">
            +39 340 7974751
          </a>
        </div>
      </section>

      <footer>
        <div>
          <a className="brand" href="#">
            Bonfanti Osteopatia
          </a>
          <p>Via Italia 197, Busnago MB</p>
        </div>
        <div className="footer-links">
          <a href={facebookUrl}>Facebook</a>
          <a href={instagramUrl}>Instagram</a>
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/cookie-policy">Cookie Policy</a>
        </div>
      </footer>

      <a className="mobile-cta" href={whatsappUrl}>
        Prenota su WhatsApp
      </a>
    </main>
  );
}
