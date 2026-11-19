import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Dark Background (it), translated from the English DarkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function DarkBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo scuro: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di un colore scuro", "Premi Schermo intero, tocca due volte l’anteprima o premi F (Esc per uscire)"],
            ["Scegliere quanto scuro", "Scegli una tonalità dal menu Tonalità, come Antracite, Canna di fucile o Giaietto"],
            ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli una dimensione"],
            ["Dare a una pagina web uno sfondo scuro", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Ogni sfondo scuro è un colore unito e semplice. Anteprima, download e CSS seguono la tonalità scelta, e ogni sfondo scuro è un PNG gratis senza filigrana. Attenua un secondo schermo di notte, mantiene il desktop tranquillo e fa risaltare testo chiaro e foto."}</p>
      </Section>
      <Section wide id="design-heading" title={"Design di sfondo scuro d’effetto"}>
        <ul className={ul}>
          <li>{"Per un design di sfondo nero, parti da una tinta scura unita e aggiungi un elemento luminoso: un testo bianco o dorato, un logo o una sottile linea di colore."}</li>
          <li>{"Antracite e Canna di fucile hanno una punta di blu, moderna accanto a ciano, verde petrolio o bianco."}</li>
          <li>
            {"Per un bagliore su una base scura, lo "}<Link href="/backgrounds/neon-background" className={link}>{"Sfondo neon"}</Link> {"illumina il nero di ciano, rosa, viola o lime."}</li>
        </ul>
      </Section>
      <Section wide id="black-heading" title={"Sfondo scuro o sfondo nero?"}>
        <p className={p}>
          {"Qui uno sfondo scuro è un grigio molto scuro, da #121212 a #36454F, non nero puro. Il grigio mantiene visibili ombre, bordi e foto scure, e il testo bianco abbaglia meno. Per un vero nero #000000, dove i pixel OLED si spengono del tutto, usa lo"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Sfondo nero"}</Link>{"."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Sfondo scuro in HD e PNG 4K"}>
        <p className={p}>
          {"Scarica PNG offre 1080p HD, 2K, 4K, Telefono (1080 × 2400) o una dimensione personalizzata fino a 8192 × 8192. Il file è senza perdita: un PNG di sfondo scuro resta pulito, senza i blocchi a macchie che mostrano spesso le immagini scure compresse."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Colori di sfondo scuro e grigi per tema scuro"}>
        <Table
          caption={"Tonalità scure nel menu Tonalità"}
          head={["Tonalità", "Hex", "Aspetto"]}
          rows={[
            ["Grigio modalità scura (predefinito)", '#121212', "Il grigio del tema scuro usato da molte app"],
            ["Nero notte / Nero uvetta", '#1B1B1B / #242124', "Quasi nero, morbido"],
            ["Giaietto / Onice", '#343434 / #353839', "Grigio neutro profondo"],
            ["Canna di fucile / Antracite", '#2A3439 / #36454F', "Grigio scuro con una nota blu fredda"],
            ["Grigio ardesia scuro", '#2F4F4F', "Grigio-verde scuro"],
          ]}
        />
      </Section>
      <Section wide id="uses-heading" title={"Sfondo scuro per fotoritocco, storie e miniature"}>
        <ul className={ul}>
          <li>{"Fotoritocco: uno sfondo scuro dietro un prodotto o un ritratto scontornato rende facile giudicare colori e contorni."}</li>
          <li>{"Storia di Instagram o sfondo del telefono: scarica il formato Telefono (1080 × 2400)."}</li>
          <li>{"Miniature, banner e slide: scarica in 1080p o 4K e aggiungi sopra un testo chiaro e grassetto."}</li>
        </ul>
      </Section>
    </div>
  )
}
