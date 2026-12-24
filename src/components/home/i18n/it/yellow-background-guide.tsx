import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Yellow Background (it), translated from the English YellowBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function YellowBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo giallo: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di giallo", "Premi Schermo intero, tocca due volte l’anteprima o premi F"],
            ["Scegliere una tonalità di giallo", "Scegline una dal menu Tonalità, come Limone, Oro o Giallo chiaro"],
            ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli una dimensione"],
            ["Dare a una pagina web uno sfondo giallo", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Anteprima, download e CSS usano la tonalità scelta. Ogni PNG è uno sfondo giallo in tinta unita, senza filigrana né registrazione."}</p>
      </Section>
      <Section wide id="images-heading" title={"Immagini di sfondo giallo HD: 1080p, 4K e formato telefono"}>
        <p className={p}>{"Salva sfondi gialli come PNG senza perdita, con un colore nitido e uniforme:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) e 2K (2560 × 1440) per slide, miniature e video."}</li>
          <li>{"4K (3840 × 2160) per TV e montaggio video."}</li>
          <li>{"Telefono (1080 × 2400) per lo sfondo della schermata di blocco o home."}</li>
          <li>{"Una dimensione personalizzata fino a 8192 × 8192 per banner, post o uno sfondo per il fotoritocco."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Sfondo giallo chiaro: tonalità tenui e pallide"}>
        <p className={p}>
          {"Per uno sfondo giallo chiaro, apri il menu Tonalità e scegli Giallo chiaro (#FFFFE0), il più pallido, o Giallo pastello (#FDFD96), un tono burro tenue. Entrambi sono abbastanza tenui per metterci sopra testo scuro."}</p>
      </Section>
      <Section wide id="design-heading" title={"Design di sfondo giallo: dorato, vivace e misto"}>
        <Table
          caption={"Tonalità di giallo nel menu Tonalità"}
          head={["Tonalità", "Hex", "Aspetto"]}
          rows={[
            ["Giallo (predefinito)", "#FACC15", "Caldo e solare"],
            ["Giallo puro", "#FFFF00", "Il giallo più vivo che uno schermo mostri"],
            ["Limone", "#FFF700", "Fresco e frizzante"],
            ["Oro", "#FFD700", "Dorato e ricco"],
            ["Ambra", "#FFBF00", "Più profondo, vicino all’arancione"],
          ]}
        />
        <p className={p}>
          {"Vuoi uno sfondo giallo misto a bianco o ad altri colori tenui? Scegli lo stile Limone menta nello"}{' '}
          <Link href="/backgrounds/pastel-background" className={link}>{"Sfondo pastello"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
