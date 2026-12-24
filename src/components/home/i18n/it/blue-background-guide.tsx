import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Blue Background (it), translated from the English BlueBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlueBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo blu: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di blu", "Premi Schermo intero, tocca due volte l’anteprima o premi F"],
            ["Scegliere una tonalità di blu", "Scegline una dal menu Tonalità, come Blu navy, Blu reale o Celeste"],
            ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli una dimensione"],
            ["Dare a una pagina web uno sfondo blu", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Anteprima, download e CSS usano la tonalità scelta. Ogni PNG è uno sfondo blu in tinta unita, senza filigrana né registrazione."}</p>
      </Section>
      <Section wide id="images-heading" title={"Immagini di sfondo blu: HD, 4K e formato telefono"}>
        <p className={p}>{"Salva un’immagine di sfondo blu in una di queste dimensioni:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) e 2K (2560 × 1440) per slide, video e la maggior parte dei monitor."}</li>
          <li>{"4K (3840 × 2160) per TV, montaggio video e stampe ad alta risoluzione."}</li>
          <li>{"Telefono (1080 × 2400) per uno sfondo blu nella schermata di blocco o home."}</li>
          <li>{"Una dimensione personalizzata fino a 8192 × 8192 per post, banner o uno sfondo nel fotoritocco."}</li>
        </ul>
      </Section>
      <Section wide id="design-heading" title={"Design di sfondo blu: tonalità e sfumature"}>
        <Table
          caption={"Tonalità di blu nel menu Tonalità"}
          head={["Tonalità", "Hex", "Aspetto"]}
          rows={[
            ["Blu (predefinito)", "#0066FF", "Vivace e pulito"],
            ["Blu puro", "#0000FF", "Il blu più saturo che uno schermo mostri"],
            ["Blu reale", '#4169E1', "Ricco e caldo"],
            ["Blu navy", '#000080', "Scuro e professionale"],
            ["Celeste", "#87CEEB", "Chiaro e rilassante"],
          ]}
        />
        <p className={p}>
          {"Vuoi sfondi blu con più colori? Scegli lo stile Oceano o Notte nello"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Sfondo sfumato"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
