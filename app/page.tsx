"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import heroImage from "../immagini/unnamed (8).webp";
import introImage from "../immagini/unnamed (5).webp";
import kneeImage from "../immagini/unnamed (3).webp";
import neckImage from "../immagini/unnamed (4).webp";
import skeletonImage from "../immagini/unnamed (1).webp";
import portraitImage from "../immagini/unnamed (9).webp";

const whatsappUrl = "https://wa.me/393407974751";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Via+Italia+197+Busnago+MB";
const facebookUrl =
  "https://www.facebook.com/bonfantiosteopatia/?locale=it_IT";
const instagramUrl = "https://www.instagram.com/bonfanti_osteopatia/";

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-90px" },
  transition: { duration: 0.65, ease: "easeOut" },
} as const;

const approach = [
  {
    n: "01",
    title: "Ascolto",
    text: "Sintomi, abitudini, lavoro e storia personale prima di iniziare il trattamento.",
  },
  {
    n: "02",
    title: "Valutazione",
    text: "Il movimento viene osservato per capire dove il corpo compensa o si protegge.",
  },
  {
    n: "03",
    title: "Trattamento",
    text: "Tecniche manuali proporzionate alla persona e al momento in cui si trova.",
  },
  {
    n: "04",
    title: "Indicazioni pratiche",
    text: "Poche indicazioni chiare da portare nella quotidianità, quando servono davvero.",
  },
];

const treatments = [
  ["Schiena e zona lombare", "Rigidità, fastidi ricorrenti e difficoltà nei movimenti quotidiani."],
  ["Collo e spalle", "Tensioni cervicali, lavoro al computer e limitazione del movimento."],
  ["Postura", "Non una posizione perfetta, ma più libertà e consapevolezza."],
  ["Sportivi", "Sovraccarichi, recupero e ritorno graduale all'attività."],
  ["Sciatalgia", "Un approccio prudente per capire cosa irrita la zona e come gestirla."],
  ["Mobilità e prevenzione", "Sedute mirate per mantenere movimento e benessere nel tempo."],
];

const people = [
  {
    title: "Vita quotidiana",
    text: "Per chi sente il corpo rigido dopo lavoro, guida o posture mantenute.",
    image: introImage,
  },
  {
    title: "Sport e movimento",
    text: "Per chi vuole tornare ad allenarsi con più controllo e meno paura del carico.",
    image: kneeImage,
  },
  {
    title: "Prevenzione",
    text: "Per chi vuole preservare mobilità, autonomia e ascolto del proprio corpo.",
    image: skeletonImage,
  },
];

const reviews = [
  {
    name: "Giacomo M.",
    text: "Paolo è competente, professionale e attento alle indicazioni del paziente. Mi sono sentito seguito con serietà.",
  },
  {
    name: "Marcello V.",
    text: "Ho trovato competenza e chiarezza. Ogni passaggio viene spiegato con cura, senza fretta.",
  },
  {
    name: "Alessandro C.",
    text: "Gentile, disponibile e molto professionale. Un approccio concreto che aiuta a capire meglio il problema.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero-shell">
        <nav className="nav-floating" aria-label="Navigazione principale">
          <a className="logo" href="#">
            Bonfanti Osteopatia
          </a>
          <div className="nav-links">
            <a href="#approccio">Approccio</a>
            <a href="#trattamenti">Trattamenti</a>
            <a href="#recensioni">Recensioni</a>
            <a href="#dove-siamo">Dove siamo</a>
            <a href="#contatti">Contatti</a>
          </div>
          <a className="nav-whatsapp" href={whatsappUrl}>
            WhatsApp
          </a>
        </nav>

        <div className="hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="label">Osteopata a Busnago</p>
            <h1>
              Muoversi meglio.
              <br />
              Vivere meglio.
            </h1>
            <p>
              Osteopatia a Busnago per chi convive con dolore, rigidità o
              limitazioni nei movimenti e vuole ritrovare equilibrio e naturalezza.
            </p>
            <div className="hero-actions">
              <a className="button primary" href={whatsappUrl}>
                Prenota una visita
              </a>
              <a className="button secondary" href="#dove-siamo">
                Come raggiungere lo studio
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-media"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <Image
              src={heroImage}
              alt="Paolo Bonfanti durante un trattamento osteopatico sul lettino"
              fill
              priority
              quality={92}
              sizes="(max-width: 760px) 100vw, (max-width: 1200px) 48vw, 620px"
            />
          </motion.div>
        </div>

        <div className="hero-benefits">
          <span>Valutazione manuale</span>
          <span>Approccio personalizzato</span>
          <span>Studio presso Il Globo</span>
        </div>
      </section>

      <section className="section intro-section">
        <motion.div {...fadeUp} className="intro-grid">
          <div className="intro-media">
            <Image
              src={introImage}
              alt="Trattamento osteopatico in studio"
              fill
              quality={90}
              sizes="(max-width: 900px) 100vw, 520px"
            />
          </div>
          <div className="intro-copy">
            <p className="label">Studio osteopatico</p>
            <h2>Un approccio manuale, preciso e costruito sulla persona.</h2>
            <p>
              Ogni visita parte dall'ascolto e da una valutazione del movimento.
              L'obiettivo è capire cosa limita il corpo e lavorare in modo
              proporzionato, con indicazioni semplici e concrete.
            </p>
          </div>
        </motion.div>
      </section>

      <section id="approccio" className="section">
        <motion.div {...fadeUp} className="section-heading">
          <p className="label">Approccio</p>
          <h2>Quattro passaggi, senza protocolli uguali per tutti.</h2>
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
        <motion.div {...fadeUp} className="section-heading">
          <p className="label">Trattamenti</p>
          <h2>Quando può aiutarti l'osteopatia.</h2>
        </motion.div>
        <div className="treatments-grid">
          {treatments.map(([title, text], index) => (
            <motion.article
              {...fadeUp}
              className={index === 0 || index === 5 ? "wide" : ""}
              key={title}
            >
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section people-section">
        <motion.div {...fadeUp} className="section-heading">
          <p className="label">Per chi è</p>
          <h2>Tre situazioni diverse. La stessa attenzione al movimento.</h2>
        </motion.div>
        <div className="people-grid">
          {people.map((item) => (
            <motion.article {...fadeUp} key={item.title}>
              <div className="people-image">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  quality={88}
                  sizes="(max-width: 760px) 100vw, 33vw"
                />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="recensioni" className="section reviews-section">
        <motion.div {...fadeUp} className="section-heading">
          <p className="label">Fiducia</p>
          <h2>Cosa dicono i pazienti.</h2>
        </motion.div>
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <motion.article
              {...fadeUp}
              className={index === 1 ? "featured" : ""}
              key={review.name}
            >
              <span>★★★★★</span>
              <p>“{review.text}”</p>
              <strong>{review.name}</strong>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="booking-band">
        <motion.div {...fadeUp} className="booking-content">
          <div>
            <p className="label">Prenotazione</p>
            <h2>Prenotare è semplice.</h2>
            <p>
              Scrivi su WhatsApp, racconta brevemente cosa senti e concorda
              giorno e orario direttamente con Paolo Bonfanti.
            </p>
          </div>
          <div className="booking-steps">
            <article>
              <span>01</span>
              <p>Scrivi su WhatsApp</p>
            </article>
            <article>
              <span>02</span>
              <p>Racconta il problema</p>
            </article>
            <article>
              <span>03</span>
              <p>Concorda l'orario</p>
            </article>
          </div>
          <div className="booking-actions">
            <a className="button light" href={whatsappUrl}>
              Prenota su WhatsApp
            </a>
            <a href="tel:+393407974751">+39 340 7974751</a>
          </div>
        </motion.div>
      </section>

      <section id="dove-siamo" className="section location-section">
        <motion.div {...fadeUp} className="location-grid">
          <div>
            <p className="label">Dove siamo</p>
            <h2>Busnago, dentro il Centro Commerciale Il Globo.</h2>
            <p>
              Via Italia 197, Busnago MB. Ingresso 1, accanto a Intesa Sanpaolo,
              secondo piano, ufficio 25.
            </p>
            <div className="location-points">
              <span>Parcheggio del centro commerciale</span>
              <span>Ingresso 1</span>
              <span>Secondo piano, ufficio 25</span>
            </div>
            <a className="button primary" href={mapsUrl} target="_blank" rel="noreferrer">
              Apri Google Maps
            </a>
          </div>
          <div className="map-card">
            <iframe
              title="Mappa di Bonfanti Osteopatia a Busnago"
              src="https://www.google.com/maps?q=Via%20Italia%20197%20Busnago%20MB&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </section>

      <section className="section portrait-section">
        <motion.div {...fadeUp} className="portrait-grid">
          <div>
            <p className="label">Paolo Bonfanti</p>
            <h2>Uno studio essenziale, un riferimento chiaro.</h2>
            <p>
              Il sito è predisposto per sostituire facilmente le immagini con
              nuovi scatti professionali, mantenendo la stessa struttura.
            </p>
          </div>
          <div className="portrait-image">
            <Image
              src={portraitImage}
              alt="Paolo Bonfanti in studio"
              fill
              quality={90}
              sizes="(max-width: 760px) 100vw, 360px"
            />
          </div>
          <div className="detail-image">
            <Image
              src={neckImage}
              alt="Dettaglio di trattamento osteopatico"
              fill
              quality={88}
              sizes="(max-width: 760px) 100vw, 320px"
            />
          </div>
        </motion.div>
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
