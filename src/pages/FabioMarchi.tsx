// src/pages/FabioMarchi.tsx
// Sezione "In memoria di Fabio Marchi" — francescocitino.it

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const ORIGIN = "https://www.dmmco.com/ipnosi/";

// true  = link alla copia su Wayback Machine (resta anche se dmmco.com sparisce)
// false = link diretto al sito di backup
// PRIMA di metterlo a true: salvare le pagine su https://web.archive.org/save
const USE_ARCHIVE = true;

const href = (page: string) =>
  USE_ARCHIVE ? `https://web.archive.org/web/${ORIGIN}${page}` : `${ORIGIN}${page}`;

type Article = { title: string; page: string };
type Group = { name: string; items: Article[] };

const GROUPS: Group[] = [
  {
    name: "Erickson, l'uomo e il metodo",
    items: [
      { title: "Erickson, l'uomo e la sua opera", page: "opera.htm" },
      { title: "Come intendeva l'inconscio", page: "inc.htm" },
      { title: "Alcuni esempi dell'approccio di Erickson", page: "esempi.htm" },
    ],
  },
  {
    name: "Trance e mente-corpo",
    items: [
      { title: "Comune trance quotidiana", page: "trance.htm" },
      { title: "Cosa succede durante l'ipnosi?", page: "cosa.htm" },
      { title: "Ritmi ultradiani", page: "ultradiani.htm" },
      { title: "Comunicazione mente-corpo", page: "mc.htm" },
      { title: "La realtà dell'illusione", page: "realIllusion.htm" },
    ],
  },
  {
    name: "Comunicazione e influenza",
    items: [
      { title: "Rapport", page: "rapport.htm" },
      { title: "Scenografia dell'influenza", page: "scenografia.htm" },
      { title: "La persuasione", page: "persuasione.htm" },
      { title: "Come fare cose con le parole", page: "fare.htm" },
      { title: "Induzione con la conversazione", page: "conversazione.htm" },
      { title: "La suggestione", page: "suggestione.htm" },
      { title: "Memi", page: "memi.htm" },
    ],
  },
  {
    name: "Mappe, realtà e paradosso",
    items: [
      { title: "La struttura della mappa", page: "mappa.htm" },
      { title: "La realtà inventata", page: "real.htm" },
      { title: "Il paradosso", page: "paradosso.htm" },
      { title: "Interventi metaforici e paradossali", page: "direttive.htm" },
      { title: "Ordeal Therapy", page: "ordeal.htm" },
    ],
  },
  {
    name: "Sintomo e resistenza",
    items: [
      { title: "Come intendere il sintomo", page: "sintomo.htm" },
      { title: "La resistenza", page: "resistenza.htm" },
    ],
  },
  {
    name: "Tecnica ipnotica",
    items: [
      { title: "Presupposti dell'ipnosi", page: "presupposti.htm" },
      { title: "Tipi di ipnosi", page: "tipi.htm" },
      { title: "Metodo indiretto", page: "indiretto.htm" },
      { title: "Linguaggio ipnotico", page: "linguiaggio.htm" },
      { title: "Induzioni semplici e complesse", page: "induzioni.htm" },
      { title: "Utilizzazione", page: "utilizzazione.htm" },
      { title: "Schema del fenomeno ipnotico", page: "schema.htm" },
      { title: "Specializzazione emisferica", page: "emisfero.htm" },
      { title: "Disseminazione", page: "dissemin.htm" },
      { title: "Confusione", page: "confusione.htm" },
      { title: "Distonia", page: "distonia.htm" },
    ],
  },
  {
    name: "Metafora e oltre",
    items: [
      { title: "Funzione della metafora", page: "metafora.htm" },
      { title: "Prescrizioni metaforiche e paradossali", page: "prescrizioni.htm" },
      { title: "Freud e l'ipnosi", page: "freud.htm" },
      { title: "Essere simmetrico e asimmetrico", page: "blanco.htm" },
      { title: "Essere simmetrico e asimmetrico — revisited", page: "multidimensionale2.htm" },
      { title: "Sogni lucidi e costruttivismo", page: "sogni.htm" },
    ],
  },
  {
    name: "Potenziale umano e gruppi totalitari",
    items: [
      { title: "Mesmer, New Thought, PNL e gruppi del potenziale umano", page: "mesmer.htm" },
      { title: "PNL", page: "pnl.htm" },
      { title: "Il linguaggio nei gruppi totalitari", page: "lingtot.htm" },
      { title: "La dissonanza cognitiva", page: "dissonanza.htm" },
      { title: "Le dinamiche nei gruppi totalitari", page: "dinamiche.htm" },
      { title: "La catarsi nei gruppi totalitari", page: "catarsi.htm" },
      { title: "Effetto sollievo", page: "sollievo.htm" },
      { title: "Analisi di un nuovo movimento del potenziale umano", page: "scn.htm" },
    ],
  },
  {
    name: "Varie",
    items: [{ title: "Appunti di viaggio", page: "appunti.htm" }],
  },
];

const FabioMarchi = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>In memoria di Fabio Marchi | Dott. Francesco Citino</title>
      <meta
        name="description"
        content="Un ricordo di Fabio Marchi e l'indice dei suoi scritti sull'ipnosi ericksoniana."
      />
    </Helmet>

    <Navbar />
    <main className="pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <Button variant="ghost" asChild className="mb-8">
          <Link to="/">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Torna alla home
          </Link>
        </Button>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-2">
            In memoria
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Fabio Marchi
          </h1>

          {/* === TESTO DA FAR APPROVARE / RISCRIVERE A CITINO === */}
          <div className="prose prose-lg max-w-none text-foreground mb-10">
            <p>
              Fabio è stato un collega e un amico. Il suo lavoro sull'ipnosi ericksoniana,
              sulla comunicazione e sulle dinamiche dei gruppi è stato unico, e ha
              influenzato molto le mie ricerche.
            </p>
            <p>
              Ho voluto dedicargli questa pagina perché i suoi scritti non vadano persi.
              Qui sotto trovi l'indice dei suoi articoli: tutti i testi sono di Fabio
              Marchi e restano consultabili nella loro versione originale.
            </p>
            <p className="text-muted-foreground">— Francesco Citino</p>
          </div>
          {/* === FINE TESTO === */}

          <h2 className="text-xl font-semibold text-foreground mb-6">Gli scritti di Fabio</h2>

          <div className="space-y-8">
            {GROUPS.map((g) => (
              <section key={g.name} className="border-t border-border pt-6">
                <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-3">
                  {g.name}
                </h3>
                <ul className="space-y-2">
                  {g.items.map((a) => (
                    <li key={a.page}>
                      <a
                        href={href(a.page)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                      >
                        {a.title}
                        <ExternalLink className="w-3.5 h-3.5 opacity-50" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-accent/50 border border-border">
            <div className="flex items-start gap-4">
              <BookOpen className="w-7 h-7 text-primary shrink-0 mt-1" />
              <div className="text-muted-foreground space-y-2">
                <p className="italic">«L'ipnosi non esiste — tutto è ipnosi.»</p>
                <p className="text-sm">
                  Testi e contenuti © Fabio Marchi. Sito originale:{" "}
                  <a href={USE_ARCHIVE ? `https://web.archive.org/web/${ORIGIN}` : ORIGIN}
                     target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                    dmmco.com/ipnosi
                  </a>
                  {" · "}
                  <a href="http://www.youtube.com/user/fabio44161"
                     target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                    il suo canale YouTube
                  </a>
                </p>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </main>
    <Footer />
  </div>
);

export default FabioMarchi;
