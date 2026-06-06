"use client";

import { motion } from "framer-motion";

const whatsappUrl = "https://wa.me/393407974751";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Via+Italia+197+Busnago+MB";
const facebookUrl =
  "https://www.facebook.com/bonfantiosteopatia/?locale=it_IT";
const instagramUrl = "https://www.instagram.com/bonfanti_osteopatia/";

const fallbackHero =
  "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=2200&q=88";

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: "easeOut" },
} as const;

const approach = [
  {
    n: "01",
    title: "Ascolto",
    text: "Sintomi, abitudini, lavoro, sport e storia personale prima di qualsiasi trattamento.",
  },
  {
    n: "02",
    title: "Valutazione",
    text: "Il movimento viene osservato per capire dove il corpo compensa e si protegge.",
  },
  {
    n: "03",
    title: "Trattamento",
    text: "Tecniche manuali proporzionate alla persona, senza protocolli identici per tutti.",
  },
  {
    n: "04",
    title: "Continuità",
    text: "Indicazioni semplici e controlli mirati quando servono davvero.",
  },
];

const treatments = [
  {
    title: "Schiena e zona lombare",
    text: "Rigidità, fastidi ricorrenti e difficoltà nei movimenti quotidiani.",
    className: "wide",
  },
  {
    title: "Collo e spalle",
    text: "Tensioni cervicali, lavoro al computer e limitazione del movimento.",
  },
  {
    title: "Postura",
    text: "Non una posizione perfetta, ma più libertà e consapevolezza.",
    className: "quiet",
  },
  {
    title: "Sportivi",
    text: "Sovraccarichi, recupero e ritorno graduale all'attività.",
  },
  {
    title: "Sciatalgia",
    text: "Un approccio prudente per capire cosa irrita la zona e come gestirla.",
  },
  {
    title: "Mobilità e prevenzione",
    text: "Sedute mirate per mantenere movimento e benessere nel tempo.",
    className: "wide dark",
  },
];

const people = [
  {
    title: "Vita quotidiana",
    text: "Per chi sente il corpo rigido dopo lavoro, guida, stress o posture mantenute.",
    img: "/images/bonfanti-consulenza.jpg",
    fallback:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=82",
  },
  {
    title: "Sport e movimento",
    text: "Per chi vuole tornare ad allenarsi con più controllo e meno paura del carico.",
    img: "/images/bonfanti-trattamento-lettino.jpg",
    fallback:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=82",
  },
  {
    title: "Prevenzione",
    text: "Per chi vuole preservare mobilità, autonomia e ascolto del proprio corpo.",
    img: "/images/bonfanti-scheletro.jpg",
    fallback:
      "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=1200&q=82",
  },
];

const reviews = [
  {
    name: "Giacomo M.",
    text: "Paolo è competente, professionale e sempre attento alle indicazioni del paziente. Mi sono sentito seguito con serietà e disponibilità.",
  },
  {
    name: "Marcello V.",
    text: "Ho trovato la competenza e la chiarezza che cercavo. Le sedute sono piacevoli e ogni passaggio viene spiegato con cura.",
  },
  {
    name: "Alessandro C.",
    text: "Gentile, disponibile ed estremamente professionale. Un approccio concreto che aiuta a capire meglio il problema.",
  },
  {
    name: "Laura T.",
    text: "Paolo ha capito subito il mio problema e mi ha fatto sentire a mio agio. Studio ordinato, clima umano e professionale.",
  },
];

function Photo({
  src,
  fallback,
  alt,
  className,
}: {
  src: string;
  fallback: string;
  alt: string;
  className?: string;
}) {
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      onError={(event) => {
        event.currentTarget.src = fallback;
      }}
    />
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero-shell">
        <Photo
          className="hero-photo"
          src="/images/bonfanti-trattamento-collo.jpg"
          fallback={fallbackHero}
          alt="Paolo Bonfanti durante un trattamento osteopatico"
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
          <p className="hero-copy">
            Osteopatia per chi convive con dolore, rigidità o limitazioni nei
            movimenti e desidera ritrovare equilibrio e benessere.
          </p>
          <div className="hero-actions">
            <a className="hero-primary" href={whatsappUrl}>
              Prenota una visita
            </a>
            <a className="hero-secondary" href="#dove-siamo">
              Dove si trova lo studio
            </a>
          </div>
        </motion.div>

        <div className="hero-benefits" aria-label="Informazioni rapide">
          <span>Valutazione manuale</span>
          <span>Approccio personalizzato</span>
          <span>Centro Commerciale Il Globo</span>
        </div>
      </section>

      <section id="approccio" className="section approach-section">
        <motion.div {...fadeUp} className="section-title">
          <p className="eyebrow">Approccio</p>
          <h2>Un metodo preciso, costruito sulla persona.</h2>
        </motion.div>
        <div className="approach-list">
          {approach.map((item) => (
            <motion.article {...fadeUp} key={item.n}>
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
          <h2>Quando può aiutarti l'osteopatia.</h2>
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

      <section className="section studio-section">
        <motion.div {...fadeUp} className="studio-layout">
          <div className="studio-copy">
            <p className="eyebrow">Per chi è</p>
            <h2>Tre situazioni diverse. La stessa attenzione al movimento.</h2>
          </div>
          <div className="studio-photos">
            {people.map((item) => (
              <article key={item.title}>
                <Photo
                  src={item.img}
                  fallback={item.fallback}
                  alt={`Foto dello studio per ${item.title}`}
                />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="booking-band">
        <motion.div {...fadeUp}>
          <p className="eyebrow">Prenotazione</p>
          <h2>Prenotare è semplice.</h2>
          <p>
            Scrivi su WhatsApp, racconta brevemente cosa senti e concorda giorno
            e orario direttamente con Paolo Bonfanti.
          </p>
        </motion.div>
        <motion.div {...fadeUp} className="booking-steps">
          <article>
            <span>01</span>
            <p>Scrivi su WhatsApp</p>
          </article>
          <article>
            <span>02</span>
            <p>Descrivi il problema</p>
          </article>
          <article>
            <span>03</span>
            <p>Concorda l'orario</p>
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
              Apri nel navigatore
            </a>
          </div>
          <iframe
            className="map-frame"
            title="Mappa di Bonfanti Osteopatia a Busnago"
            src="https://www.google.com/maps?q=Via%20Italia%20197%20Busnago%20MB&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </section>

      <section className="section reviews-section">
        <motion.div {...fadeUp} className="reviews-head">
          <p className="eyebrow">Fiducia</p>
          <h2>Cosa dicono i pazienti.</h2>
        </motion.div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <motion.article {...fadeUp} key={review.name}>
              <span className="stars" aria-label="Valutazione 5 stelle">
                ★★★★★
              </span>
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
