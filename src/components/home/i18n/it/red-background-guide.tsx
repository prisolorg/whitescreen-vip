import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Red Background (it), translated from the English RedBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function RedBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo rosso: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di rosso", "Premi Schermo intero, tocca due volte l’anteprima o premi F"],
            ["Scegliere una tonalità di rosso", "Scegline una dal menu Tonalità, come Cremisi, Scarlatto o Bordeaux"],
            ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli una dimensione"],
            ["Dare a una pagina web uno sfondo rosso", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Anteprima, download e CSS usano la tonalità scelta. Ogni PNG di sfondo rosso è in tinta unita, senza filigrana né registrazione."}</p>
      </Section>
      <Section wide id="images-heading" title={"Immagini di sfondo rosso: HD, 4K e formato telefono"}>
        <p className={p}>{"Salva sfondi rossi in una di queste dimensioni:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) e 2K (2560 × 1440) per slide, video e la maggior parte dei monitor."}</li>
          <li>{"4K (3840 × 2160) per TV e montaggio video."}</li>
          <li>{"Telefono (1080 × 2400) per lo sfondo della schermata di blocco o home."}</li>
          <li>{"Una dimensione personalizzata fino a 8192 × 8192 per post, banner o uno sfondo fotografico."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Sfondo rosso bello: tonalità dallo scarlatto al bordeaux"}>
        <Table
          caption={"Tonalità di rosso nel menu Tonalità"}
          head={["Tonalità", "Hex", "Aspetto"]}
          rows={[
            ["Rosso (predefinito)", "#DC2626", "Deciso e pulito"],
            ["Rosso puro", "#FF0000", "Il rosso più vivo che uno schermo mostri"],
            ["Scarlatto", "#FF2400", "Vivace, leggermente aranciato"],
            ["Cremisi", "#DC143C", "Ricco, leggermente rosato"],
            ["Bordeaux", '#800020', "Scuro e profondo"],
          ]}
        />
        <p className={p}>
          {"Vuoi uno sfondo rosso che sfumi nell’arancione e nell’oro? Scegli lo stile Fuoco nello"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Sfondo sfumato"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
