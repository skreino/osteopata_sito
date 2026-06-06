"use client";

import { motion } from "framer-motion";

const whatsappUrl = "https://wa.me/393407974751";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Via+Italia+197+Busnago+MB";
const facebookUrl =
  "https://www.facebook.com/bonfantiosteopatia/?locale=it_IT";
const instagramUrl = "https://www.instagram.com/bonfanti_osteopatia/";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-90px" },
  transition: { duration: 0.7, ease: "easeOut" },
} as const;

const approach = [
  {
    n: "01",
    title: "Ascolto reale",
    text: "Prima dei test manuali: sintomi, abitudini, lavoro, sport e storia personale.",
  },
  {
    n: "02",
    title: "Valutazione del movimento",
    text: "Il corpo viene osservato nel modo in cui si muove, compensa e protegge.",
  },
  {
    n: "03",
    title: "Trattamento manuale",
    text: "Tecniche proporzionate alla persona, senza protocolli uguali per tutti.",
    featured: true,
  },
  {
    n: "04",
    title: "Indicazioni semplici",
    text: "Poche cose chiare da portare nella quotidianita, quando servono davvero.",
  },
  {
    n: "05",
    title: "Continuita",
    text: "Controlli mirati per mantenere mobilita, autonomia e benessere funzionale.",
  },
];

const treatments = [
  {
    title: "Schiena e zona lombare",
    text: "Rigidita, fastidi ricorrenti e difficolta nei movimenti quotidiani.",
    className: "wide",
  },
  {
    title: "Collo e spalle",
    text: "Tensioni cervicali, lavoro al computer e limitazione del movimento.",
  },
  {
    title: "Postura",
    text: "Non una posizione perfetta, ma piu liberta e consapevolezza.",
    className: "tall",
  },
  {
    title: "Sportivi",
    text: "Sovraccarichi, recupero e ritorno graduale all'attivita.",
  },
  {
    title: "Sciatalgia",
    text: "Un approccio prudente per capire cosa irrita la zona e come gestirla.",
  },
  {
    title: "Mobilita e prevenzione",
    text: "Sedute mirate per mantenere movimento e benessere nel tempo.",
    className: "wide blue",
  },
];

const people = [
  {
    title: "Vita quotidiana",
    text: "Per chi sente il corpo rigido dopo lavoro, guida, stress o posture mantenute.",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=82",
  },
  {
    title: "Sport e movimento",
    text: "Per chi vuole tornare ad allenarsi con piu controllo e meno paura del carico.",
    img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=82",
  },
  {
    title: "Prevenzione",
    text: "Per chi vuole preservare mobilita, autonomia e ascolto del proprio corpo.",
    img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=82",
  },
];

const reviews = [
  {
    name: "Marta R.",
    text: "Mi sono sentita ascoltata. La visita e stata chiara, tranquilla, senza fretta.",
  },
  {
    name: "Luca P.",
    text: "Approccio concreto. Ho capito meglio il mio problema e come gestirlo.",
  },
  {
    name: "Elena S.",
    text: "Studio ordinato, facile da raggiungere, con un clima professionale ma umano.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero-shell">
        <img
          className="hero-photo"
          src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=2200&q=88"
          alt="Placeholder editoriale di trattamento sanitario manuale in studio luminoso"
        />
        <div className="hero-overlay" />

        <nav className="nav-floating" aria-label="Navigazione principale">
          <a className="logo" href="#">
            Bonfanti Osteopatia
          </a>
          <div>
            <a href="#approccio">Approccio</a>
            <a href="#trattamenti">Trattamenti</a>
            <a href="#dove-siamo">Dove siamo</a>
            <a href="#contatti">Contatti</a>
          </div>
          <a className="nav-whatsapp" href={whatsappUrl}>
            WhatsApp
          </a>
        </nav>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="hero-label">Osteopata a Busnago</p>
          <h1>
            Muoversi meglio.
            <br />
            Vivere meglio.
          </h1>
          <div className="hero-bottom">
            <span>
              Osteopatia per chi convive con dolore, rigidita o limitazioni nei
              movimenti e desidera ritrovare equilibrio e benessere.
            </span>
            <div className="hero-actions">
              <a className="hero-primary" href={whatsappUrl}>
                Prenota una visita
              </a>
              <a className="hero-secondary" href="#dove-siamo">
                Scopri lo studio
              </a>
            </div>
          </div>
        </motion.div>

        <div className="hero-benefits" aria-label="Benefici principali">
          <span>✓ Valutazione manuale</span>
          <span>✓ Approccio personalizzato</span>
          <span>✓ Studio presso Il Globo</span>
        </div>
      </section>

      <section id="approccio" className="section approach-section">
        <motion.div {...fadeUp} className="section-title">
          <p className="eyebrow">Approccio</p>
          <h2>Un metodo sobrio, preciso, costruito sulla persona.</h2>
        </motion.div>
        <div className="approach-list">
          {approach.map((item) => (
            <motion.article
              {...fadeUp}
              className={item.featured ? "featured" : ""}
              key={item.n}
            >
              <span>{item.n}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="trattamenti" className="section treatments-section">
        <motion.div {...fadeUp} className="section-title compact">
          <p className="eyebrow">Trattamenti</p>
          <h2>Quando puo aiutarti l'osteopatia.</h2>
        </motion.div>
        <div className="bento-grid">
          {treatments.map((item) => (
            <motion.article
              {...fadeUp}
              className={item.className ?? ""}
              key={item.title}
            >
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section people-section">
        <motion.div {...fadeUp} className="section-title">
          <p className="eyebrow">Per chi e</p>
          <h2>Tre situazioni diverse. La stessa attenzione al movimento.</h2>
        </motion.div>
        <div className="people-grid">
          {people.map((item) => (
            <motion.article {...fadeUp} key={item.title}>
              <img src={item.img} alt={`Placeholder fotografico per ${item.title}`} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="booking-band">
        <motion.div {...fadeUp}>
          <p className="eyebrow">Prenotazione</p>
          <h2>Prenotare e semplice. Scrivi, racconta cosa senti, concorda l'orario.</h2>
        </motion.div>
        <motion.div {...fadeUp} className="booking-steps">
          <article>
            <span>01</span>
            <p>Scrivi su WhatsApp</p>
          </article>
          <article>
            <span>02</span>
            <p>Descrivi brevemente il problema</p>
          </article>
          <article>
            <span>03</span>
            <p>Concorda giorno e orario</p>
          </article>
        </motion.div>
        <a className="booking-cta" href={whatsappUrl}>
          Prenota su WhatsApp
        </a>
      </section>

      <section id="dove-siamo" className="section location-section">
        <motion.div {...fadeUp} className="location-card">
          <div>
            <p className="eyebrow">Dove siamo</p>
            <h2>Busnago, dentro il Centro Commerciale Il Globo.</h2>
            <p>
              Via Italia 197, Busnago MB. Ingresso 1, accanto alla banca Intesa
              Sanpaolo, secondo piano, ufficio numero 25.
            </p>
            <a href={mapsUrl} target="_blank" rel="noreferrer">
              Apri navigatore →
            </a>
          </div>
          <div className="mini-map" aria-label="Mappa stilizzata dello studio">
            <div className="map-road horizontal" />
            <div className="map-road vertical" />
            <div className="map-pin">Studio</div>
            <span className="map-label parking">Parcheggio</span>
            <span className="map-label entrance">Ingresso 1</span>
            <span className="map-label floor">2° piano · ufficio 25</span>
          </div>
        </motion.div>
      </section>

      <section className="section reviews-section">
        <motion.div {...fadeUp} className="section-title compact">
          <p className="eyebrow">Fiducia</p>
          <h2>Recensioni demo per mostrare il tono della prova sociale.</h2>
        </motion.div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <motion.article {...fadeUp} key={review.name}>
              <p>“{review.text}”</p>
              <strong>{review.name}</strong>
            </motion.article>
          ))}
        </div>
      </section>

      <footer id="contatti" className="site-footer">
        <div>
          <a className="footer-logo" href="#">
            Bonfanti Osteopatia
          </a>
          <p>Via Italia 197, Busnago MB</p>
        </div>
        <div className="footer-links">
          <a href={whatsappUrl}>WhatsApp</a>
          <a href="tel:+393407974751">Telefono</a>
          <a href={facebookUrl}>Facebook</a>
          <a href={instagramUrl}>Instagram</a>
          <a href="/privacy-policy">Privacy</a>
          <a href="/cookie-policy">Cookie</a>
        </div>
      </footer>

      <a className="mobile-cta" href={whatsappUrl}>
        Prenota su WhatsApp
      </a>
    </main>
  );
}
