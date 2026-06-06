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
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-90px" },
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
  ["Postura", "Non una posizione perfetta, ma più libertà e consapevolezza."],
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
      <section className="hero-frame">
        <Image
          src={heroImage}
          alt="Trattamento osteopatico manuale sul lettino"
          fill
          priority
          quality={94}
          sizes="100vw"
        />
        <div className="hero-shade" />

        <nav className="nav-floating" aria-label="Navigazione principale">
          <a className="logo" href="#">
            Bonfanti Osteopatia
          </a>
          <div className="nav-links">
            <a href="#approccio">Approccio</a>
            <a href="#trattamenti">Trattamenti</a>
            <a href="#recensioni">Recensioni</a>
            <a href="#dove-siamo">Dove siamo</a>
          </div>
          <a className="nav-whatsapp" href={whatsappUrl}>
            WhatsApp
          </a>
        </nav>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          <p className="label light">Osteopata a Busnago</p>
          <h1>
            Muoversi meglio.
            <br />
            Vivere meglio.
          </h1>
          <p>
            Osteopatia per chi convive con dolore, rigidità o limitazioni nei
            movimenti e vuole ritrovare equilibrio e naturalezza.
          </p>
          <div className="hero-actions">
            <a className="button light" href={whatsappUrl}>
              Prenota una visita
            </a>
            <a className="button ghost" href="#dove-siamo">
              Come raggiungere lo studio
            </a>
          </div>
        </motion.div>

        <div className="hero-notes">
          <span>Valutazione manuale</span>
          <span>Approccio personalizzato</span>
          <span>Studio presso Il Globo</span>
        </div>
      </section>

      <section className="paolo-section section">
        <motion.div {...fadeUp} className="paolo-copy">
          <p className="label">Paolo Bonfanti</p>
          <h2>Una presenza chiara, un lavoro manuale misurato.</h2>
          <p>
            In studio il trattamento resta essenziale: ascolto, valutazione e
            mani al lavoro. Poche parole inutili, più attenzione a come si muove
            davvero il corpo.
          </p>
        </motion.div>
        <motion.div {...fadeUp} className="paolo-portrait">
          <Image
            src={portraitImage}
            alt="Paolo Bonfanti in studio"
            fill
            quality={92}
            sizes="(max-width: 900px) 100vw, 420px"
          />
        </motion.div>
        <motion.div {...fadeUp} className="paolo-detail">
          <Image
            src={neckImage}
            alt="Dettaglio di trattamento osteopatico"
            fill
            quality={90}
            sizes="(max-width: 900px) 80vw, 300px"
          />
        </motion.div>
      </section>

      <section id="approccio" className="section editorial-split">
        <motion.div {...fadeUp} className="editorial-image tall">
          <Image
            src={introImage}
            alt="Mobilizzazione osteopatica della spalla"
            fill
            quality={90}
            sizes="(max-width: 900px) 100vw, 48vw"
          />
        </motion.div>
        <motion.div {...fadeUp} className="editorial-copy">
          <p className="label">Approccio</p>
          <h2>Un metodo essenziale, costruito sul corpo che hai davanti.</h2>
          <p>
            Ogni visita parte dall'ascolto e da una valutazione concreta del
            movimento. Il trattamento non segue un copione: viene adattato alla
            persona, al dolore e al modo in cui il corpo si protegge.
          </p>
          <div className="method-list">
            {methods.map(([n, title, text]) => (
              <article key={n}>
                <span>{n}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="trattamenti" className="section treatment-section">
        <motion.div {...fadeUp} className="section-head-row">
          <div>
            <p className="label">Trattamenti</p>
            <h2>Quando può aiutarti l'osteopatia.</h2>
          </div>
          <p>
            Una lettura manuale del movimento per affrontare rigidità, fastidi
            ricorrenti e ritorno graduale all'attività.
          </p>
        </motion.div>
        <div className="treatment-marquee">
          {treatments.map(([title, text], index) => (
            <motion.article {...fadeUp} key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section image-story">
        <motion.article {...fadeUp}>
          <div className="story-image">
            <Image
              src={kneeImage}
              alt="Dettaglio di valutazione manuale del ginocchio"
              fill
              quality={90}
              sizes="(max-width: 760px) 100vw, 34vw"
            />
          </div>
          <h3>Vita quotidiana</h3>
          <p>Per chi sente il corpo rigido dopo lavoro, guida o posture mantenute.</p>
        </motion.article>
        <motion.article {...fadeUp}>
          <div className="story-image">
            <Image
              src={neckImage}
              alt="Trattamento osteopatico del collo"
              fill
              quality={90}
              sizes="(max-width: 760px) 100vw, 34vw"
            />
          </div>
          <h3>Collo e spalle</h3>
          <p>Per tensioni cervicali, limitazioni e lavoro prolungato al computer.</p>
        </motion.article>
        <motion.article {...fadeUp}>
          <div className="story-image">
            <Image
              src={skeletonImage}
              alt="Spiegazione anatomica in studio"
              fill
              quality={90}
              sizes="(max-width: 760px) 100vw, 34vw"
            />
          </div>
          <h3>Prevenzione</h3>
          <p>Per mantenere mobilità, autonomia e ascolto del proprio corpo.</p>
        </motion.article>
      </section>

      <section id="recensioni" className="section reviews-section">
        <motion.div {...fadeUp} className="section-head-center">
          <p className="label">Fiducia</p>
          <h2>Cosa dicono i pazienti.</h2>
        </motion.div>
        <div className="reviews-grid">
          {reviews.map(([name, text], index) => (
            <motion.article
              {...fadeUp}
              className={index === 1 ? "featured" : ""}
              key={name}
            >
              <span>★★★★★</span>
              <p>"{text}"</p>
              <strong>{name}</strong>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="booking-section">
        <motion.div {...fadeUp} className="booking-panel">
          <div>
            <p className="label light">Prenotazione</p>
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
        <motion.div {...fadeUp} className="location-copy">
          <p className="label">Dove siamo</p>
          <h2>Busnago, dentro il Centro Commerciale Il Globo.</h2>
          <p>
            Via Italia 197, Busnago MB. Ingresso 1, accanto a Intesa Sanpaolo,
            secondo piano, ufficio 25.
          </p>
          <a className="button primary" href={mapsUrl} target="_blank" rel="noreferrer">
            Apri Google Maps
          </a>
        </motion.div>
        <motion.div {...fadeUp} className="map-card">
          <iframe
            title="Mappa di Bonfanti Osteopatia a Busnago"
            src="https://www.google.com/maps?q=Via%20Italia%20197%20Busnago%20MB&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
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
