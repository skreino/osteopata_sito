const whatsappUrl = "https://wa.me/393407974751";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Via+Italia+197+Busnago+MB";
const mapEmbedUrl =
  "https://www.google.com/maps?q=Via%20Italia%20197%2C%20Busnago%20MB&output=embed";
const facebookUrl =
  "https://www.facebook.com/bonfantiosteopatia/?locale=it_IT";
const instagramUrl = "https://www.instagram.com/bonfanti_osteopatia/";

const treatments = [
  {
    title: "Schiena e zona lombare",
    text: "Per rigidita, fastidi ricorrenti e difficolta nei movimenti quotidiani.",
  },
  {
    title: "Collo e spalle",
    text: "Quando tensione, lavoro al computer o postura rendono la zona cervicale limitante.",
  },
  {
    title: "Postura e mobilita",
    text: "Un lavoro sul movimento, non sulla ricerca di una posizione perfetta.",
  },
  {
    title: "Sport e sovraccarichi",
    text: "Supporto a rigidita, recupero e ritorno graduale all'attivita.",
  },
];

const method = [
  "Anamnesi chiara, senza fretta.",
  "Valutazione manuale e del movimento.",
  "Trattamento proporzionato alla persona.",
  "Indicazioni semplici da portare nella quotidianita.",
];

const reviews = [
  {
    name: "Marta R.",
    role: "paziente studio",
    text: "Mi ha colpito la calma con cui e stata fatta la valutazione. Spiegazioni semplici, trattamento preciso e ambiente molto curato.",
  },
  {
    name: "Luca P.",
    role: "paziente sportivo",
    text: "Non il solito approccio frettoloso. Ho capito meglio cosa mi dava fastidio e come gestire i carichi negli allenamenti.",
  },
  {
    name: "Elena S.",
    role: "paziente studio",
    text: "Studio facile da raggiungere, pulito, silenzioso. La visita e stata professionale ma molto umana.",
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
          <a href="#metodo">Metodo</a>
          <a href="#recensioni">Recensioni</a>
          <a href="#dove-siamo">Dove siamo</a>
          <a className="nav-cta" href={whatsappUrl}>
            Prenota
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Osteopata a Busnago</p>
          <h1>Un luogo calmo dove ritrovare movimento.</h1>
          <p>
            Trattamenti osteopatici per dolore, rigidita, postura e recupero
            funzionale. Un approccio manuale, attento e proporzionato alla
            persona.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={whatsappUrl}>
              Prenota su WhatsApp
            </a>
            <a className="quiet-link" href="#dove-siamo">
              Via Italia 197, Busnago →
            </a>
          </div>
        </div>

        <div className="hero-board" aria-label="Immagini placeholder dello studio">
          <figure className="main-photo">
            <img
              src="https://images.unsplash.com/photo-1580281657521-9f1e7c5c16de?auto=format&fit=crop&w=1400&q=82"
              alt="Placeholder di uno studio sanitario luminoso con lettino e ambiente ordinato"
            />
          </figure>
          <figure className="detail-photo">
            <img
              src="https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?auto=format&fit=crop&w=900&q=80"
              alt="Placeholder di mani durante una valutazione manuale"
            />
          </figure>
          <div className="address-note">
            <span>Studio</span>
            <p>
              Centro Commerciale Il Globo
              <br />
              ingresso 1 · secondo piano · ufficio 25
            </p>
          </div>
        </div>
      </section>

      <section className="intro-strip" aria-label="Sintesi studio">
        <p>Manuale</p>
        <p>Preciso</p>
        <p>Umano</p>
        <p>Su appuntamento</p>
      </section>

      <section id="trattamenti" className="section treatments-section">
        <div className="section-title">
          <p className="kicker">Trattamenti</p>
          <h2>Quando il corpo chiede attenzione, non rumore.</h2>
        </div>
        <div className="treatments-grid">
          {treatments.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="metodo" className="method-section">
        <div className="method-image">
          <img
            src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1500&q=82"
            alt="Placeholder di ambiente sanitario professionale e pulito"
          />
        </div>
        <div className="method-copy">
          <p className="kicker">Metodo</p>
          <h2>Prima capire. Poi trattare.</h2>
          <p>
            Ogni seduta parte dall'ascolto e da una valutazione concreta del
            movimento. Il trattamento non segue uno schema fisso: viene adattato
            alla persona, al momento e alla risposta del corpo.
          </p>
          <ol>
            {method.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section id="recensioni" className="section reviews-section">
        <div className="review-heading">
          <div>
            <p className="kicker">Fiducia</p>
            <h2>Esperienze raccontate con parole semplici.</h2>
          </div>
          <p>
            Una visita efficace si riconosce anche da come una persona si sente
            ascoltata, orientata e libera di fare domande.
          </p>
        </div>
        {/* Placeholder testimonials for the sales demo: replace with verified real reviews before launch. */}
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article key={review.name}>
              <p>“{review.text}”</p>
              <footer>
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section id="dove-siamo" className="location-section">
        <div className="location-copy">
          <p className="kicker">Dove siamo</p>
          <h2>Dentro Il Globo, facile da raggiungere.</h2>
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
        <h2>Scrivi su WhatsApp e racconta in poche righe cosa senti.</h2>
        <div>
          <a className="button button-primary" href={whatsappUrl}>
            Prenota una visita
          </a>
          <a className="phone" href="tel:+393407974751">
            +39 340 7974751
          </a>
        </div>
      </section>

      <footer className="site-footer">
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
