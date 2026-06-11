"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import heroImage from "../immagini/unnamed (8).webp";
import portraitImage from "../immagini/unnamed (9).webp";
import kneeImage from "../immagini/unnamed (3).webp";
import neckImage from "../immagini/unnamed (4).webp";
import skeletonImage from "../immagini/unnamed (1).webp";

const whatsappUrl = "https://wa.me/393407974751";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Via+Italia+197+Busnago+MB";
const facebookUrl =
  "https://www.facebook.com/bonfantiosteopatia/?locale=it_IT";
const instagramUrl = "https://www.instagram.com/bonfanti_osteopatia/";

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: "easeOut" },
} as const;

const methods = [
  [
    "01",
    "Ascolto",
    "Sintomi, abitudini, lavoro e storia personale prima di iniziare.",
  ],
  [
    "02",
    "Valutazione",
    "Il movimento viene osservato per capire dove il corpo compensa.",
  ],
  [
    "03",
    "Trattamento",
    "Tecniche manuali proporzionate alla persona e al momento.",
  ],
  [
    "04",
    "Indicazioni",
    "Poche indicazioni pratiche da portare nella quotidianità.",
  ],
];

const treatments = [
  [
    "Schiena e zona lombare",
    "Rigidità, fastidi ricorrenti e difficoltà nei movimenti quotidiani.",
  ],
  [
    "Collo e spalle",
    "Tensioni cervicali, lavoro al computer e limitazione del movimento.",
  ],
  ["Postura", "Più libertà e consapevolezza, non una posizione perfetta."],
  ["Sportivi", "Sovraccarichi, recupero e ritorno graduale all'attività."],
  [
    "Sciatalgia",
    "Un approccio prudente per capire cosa irrita la zona e come gestirla.",
  ],
  [
    "Mobilità e prevenzione",
    "Sedute mirate per mantenere movimento e benessere nel tempo.",
  ],
];

const reviews = [
  [
    "Giacomo M.",
    "Competente, professionale e attento alle indicazioni del paziente. Mi sono sentito seguito con serietà.",
  ],
  [
    "Marcello V.",
    "Ho trovato competenza e chiarezza. Ogni passaggio viene spiegato con cura, senza fretta.",
  ],
  [
    "Alessandro C.",
    "Gentile, disponibile e molto professionale. Un approccio concreto che aiuta a capire meglio il problema.",
  ],
];

export default function Home() {
  return (
    <main>
      <nav className="site-nav" aria-label="Navigazione principale">
        <a className="nav-logo" href="#">
          Bonfanti <span>Osteopatia</span>
        </a>
        <div className="nav-links">
          <a href="#approccio">Approccio</a>
          <a href="#trattamenti">Trattamenti</a>
          <a href="#recensioni">Recensioni</a>
          <a href="#dove-siamo">Studio</a>
        </div>
        <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
          Prenota
        </a>
      </nav>

      <section className="hero">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          <p className="eyebrow">Osteopata a Busnago — Centro Il Globo</p>
          <h1>
            Muoversi
            <br />
            meglio.
            <br />
            <span>Vivere meglio.</span>
          </h1>
          <p className="hero-sub">
            Osteopatia per chi convive con dolore, rigidità o limitazioni nei
            movimenti e vuole ritrovare equilibrio e naturalezza.
          </p>
          <div className="hero-actions">
            <a className="btn btn-acid" href={whatsappUrl} target="_blank" rel="noreferrer">
              Prenota una visita
            </a>
            <a className="btn btn-line" href="#dove-siamo">
              Come raggiungerci
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <span className="hero-letter" aria-hidden="true">
            bo
          </span>
          <Image
            src={heroImage}
            alt="Trattamento osteopatico manuale sul lettino"
            fill
            priority
            quality={94}
            sizes="(max-width: 900px) 100vw, 50vw"
          />
          <div className="hero-badge">
            <strong>Manuale</strong>
            <span>valutazione, trattamento, indicazioni</span>
          </div>
        </motion.div>
      </section>

      <div className="signal-strip" aria-hidden="true">
        <div>
          <span>Valutazione manuale</span>
          <span>•</span>
          <span>Approccio personalizzato</span>
          <span>•</span>
          <span>Studio presso Il Globo</span>
          <span>•</span>
          <span>Paolo Bonfanti</span>
          <span>•</span>
          <span>Busnago MB</span>
          <span>•</span>
          <span>Valutazione manuale</span>
          <span>•</span>
          <span>Approccio personalizzato</span>
          <span>•</span>
          <span>Studio presso Il Globo</span>
          <span>•</span>
        </div>
      </div>

      <section className="metrics-band">
        <article>
          <strong>
            5<span>★</span>
          </strong>
          <p>Recensioni sobrie, pazienti seguiti con attenzione e continuità.</p>
        </article>
        <article>
          <strong>
            6<span>+</span>
          </strong>
          <p>Aree di lavoro: schiena, cervicale, postura, sport e prevenzione.</p>
        </article>
        <article>
          <strong>1</strong>
          <p>Un professionista: sei sempre seguito direttamente da Paolo.</p>
        </article>
      </section>

      <section id="approccio" className="section method-section">
        <motion.div {...fadeUp} className="section-title">
          <p className="eyebrow">Metodo</p>
          <h2>Un lavoro manuale. Misurato sul tuo corpo.</h2>
        </motion.div>
        <div className="method-grid">
          <motion.div {...fadeUp} className="method-copy">
            <p>
              In studio il trattamento resta essenziale: ascolto, valutazione e
              mani al lavoro. Poche parole inutili, più attenzione a come si
              muove davvero il corpo.
            </p>
            <div className="step-list">
              {methods.map(([num, title, text]) => (
                <article key={num}>
                  <span>{num}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="portrait-card">
            <Image
              src={portraitImage}
              alt="Paolo Bonfanti in studio"
              fill
              quality={92}
              sizes="(max-width: 900px) 100vw, 44vw"
            />
            <span>Paolo Bonfanti — Osteopata</span>
          </motion.div>
        </div>
      </section>

      <section id="trattamenti" className="section treatments-section">
        <motion.div {...fadeUp} className="section-title split-title">
          <div>
            <p className="eyebrow">Trattamenti</p>
            <h2>Quando può aiutarti l'osteopatia.</h2>
          </div>
          <a className="btn btn-line dark" href={whatsappUrl} target="_blank" rel="noreferrer">
            Prenota una visita
          </a>
        </motion.div>
        <div className="treatments-grid">
          {treatments.map(([title, text], index) => (
            <motion.article {...fadeUp} key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="photo-run">
        {[
          [kneeImage, "Valutazione", "Dettaglio di valutazione manuale del ginocchio"],
          [neckImage, "Trattamento", "Trattamento osteopatico del collo"],
          [skeletonImage, "Studio", "Spiegazione anatomica in studio"],
        ].map(([image, label, alt]) => (
          <motion.article {...fadeUp} key={label as string}>
            <Image
              src={image}
              alt={alt as string}
              fill
              quality={90}
              sizes="(max-width: 760px) 100vw, 33vw"
            />
            <span>{label as string}</span>
          </motion.article>
        ))}
      </section>

      <section id="recensioni" className="section reviews-section">
        <motion.div {...fadeUp} className="section-title">
          <p className="eyebrow">Fiducia</p>
          <h2>Cosa dicono i pazienti.</h2>
        </motion.div>
        <div className="review-grid">
          {reviews.map(([name, text]) => (
            <motion.article {...fadeUp} key={name}>
              <span>★★★★★</span>
              <p>“{text}”</p>
              <strong>{name}</strong>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="booking-location">
        <motion.div {...fadeUp} className="booking-panel">
          <p className="eyebrow dark">Prenotazione</p>
          <h2>Prenotare è semplice.</h2>
          <div className="booking-steps">
            <p>
              <span>1</span> Scrivi su WhatsApp
            </p>
            <p>
              <span>2</span> Racconta brevemente il problema
            </p>
            <p>
              <span>3</span> Concorda giorno e orario con Paolo
            </p>
          </div>
          <a className="btn btn-black" href={whatsappUrl} target="_blank" rel="noreferrer">
            Scrivi su WhatsApp
          </a>
          <a className="phone-link" href="tel:+393407974751">
            +39 340 797 4751
          </a>
        </motion.div>

        <motion.div {...fadeUp} className="studio-panel">
          <p className="eyebrow">Dove siamo</p>
          <h2>Centro Commerciale Il Globo, Busnago.</h2>
          <dl>
            <div>
              <dt>Indirizzo</dt>
              <dd>Via Italia 197, Busnago MB</dd>
            </div>
            <div>
              <dt>Ingresso</dt>
              <dd>1 — accanto a Intesa Sanpaolo</dd>
            </div>
            <div>
              <dt>Studio</dt>
              <dd>Secondo piano, ufficio 25</dd>
            </div>
          </dl>
          <a className="btn btn-line dark" href={mapsUrl} target="_blank" rel="noreferrer">
            Apri Google Maps
          </a>
        </motion.div>
      </section>

      <section id="dove-siamo" className="map-section">
        <motion.div {...fadeUp} className="map-copy">
          <p className="eyebrow">Come raggiungerci</p>
          <h2>Busnago, dentro il Centro Commerciale Il Globo.</h2>
          <p>
            Ingresso 1, accanto a Intesa Sanpaolo. Secondo piano, ufficio 25.
          </p>
        </motion.div>
        <motion.div {...fadeUp} className="map-frame">
          <iframe
            title="Mappa di Bonfanti Osteopatia a Busnago"
            src="https://www.google.com/maps?q=Via%20Italia%20197%20Busnago%20MB&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </section>

      <footer id="contatti" className="site-footer">
        <a className="footer-logo" href="#">
          Bonfanti <span>Osteopatia</span>
        </a>
        <div className="footer-links">
          <a href={whatsappUrl}>WhatsApp</a>
          <a href={facebookUrl}>Facebook</a>
          <a href={instagramUrl}>Instagram</a>
          <a href="/privacy-policy">Privacy</a>
          <a href="/cookie-policy">Cookie</a>
        </div>
        <p>© 2026 Bonfanti Osteopatia — Busnago MB</p>
      </footer>

      <a className="mobile-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
    </main>
  );
}
