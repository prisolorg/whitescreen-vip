import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Orange Background (it), translated from the English OrangeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function OrangeBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo arancione: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di arancione", "Premi Schermo intero, tocca due volte l’anteprima o premi F"],
            ["Scegliere una tonalità di arancione", "Scegline una dal menu Tonalità, come Mandarino o Arancione bruciato"],
            ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli una dimensione"],
            ["Usare l’arancione in una pagina web o in un’app", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Anteprima, download e CSS usano la tonalità scelta. Ogni PNG di sfondo arancione è in tinta unita, senza filigrana né registrazione."}</p>
      </Section>
      <Section wide id="images-heading" title={"Immagini di sfondo arancione: HD, 4K e formato telefono"}>
        <p className={p}>{"Salva sfondi arancioni in una di queste dimensioni:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) e 2K (2560 × 1440) per slide, video e la maggior parte dei monitor."}</li>
          <li>{"4K (3840 × 2160) per TV e montaggio video."}</li>
          <li>{"Telefono (1080 × 2400) per lo sfondo della schermata di blocco o home."}</li>
          <li>{"Una dimensione personalizzata fino a 8192 × 8192 per post, storie o banner."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Sfondo arancione bello: tonalità dalla pesca all’arancione bruciato"}>
        <Table
          caption={"Tonalità di arancione nel menu Tonalità"}
          head={["Tonalità", "Hex", "Aspetto"]}
          rows={[
            ["Arancione (predefinito)", "#FF7A00", "Vivace e deciso"],
            ["Mandarino", '#F28500', "Caldo, leggermente dorato"],
            ["Corallo", "#FF7F50", "Morbido e rosato"],
            ["Arancione bruciato", "#CC5500", "Profondo e terroso"],
            ["Pesca", "#FFE5B4", "Pallido e rilassante"],
          ]}
        />
        <p className={p}>
          {"Vuoi uno sfondo arancione che sfumi nel rosso e nell’oro? Scegli lo stile Fuoco nello"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Sfondo sfumato"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
