import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Purple Background (it), translated from the English PurpleBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PurpleBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo viola: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di viola", "Premi Schermo intero, tocca due volte l’anteprima o premi F (Esc per uscire)"],
            ["Scegliere una tonalità di viola", "Scegline una dal menu Tonalità, come Violetto, Porpora reale o Lavanda"],
            ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli una dimensione"],
            ["Dare a una pagina web uno sfondo viola", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Anteprima, download e CSS seguono la tonalità scelta. Ogni PNG è uno sfondo viola in tinta unita, senza filigrana né registrazione. Il testo bianco si legge bene sulle tonalità scure; usa testo scuro su Lilla, Malva o Lavanda."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Tonalità di sfondo viola: vivace, chiaro e scuro"}>
        <Table
          caption={"Tonalità di viola nel menu Tonalità"}
          head={["Tonalità", "Hex", "Aspetto"]}
          rows={[
            ["Viola (predefinito)", "#7C3AED", "Ricco e luminoso"],
            ["Violetto", "#8F00FF", "Brillante, il viola più vivo"],
            ["Porpora reale", '#7851A9', "Sobrio e classico"],
            ["Indaco", '#4B0082', "Molto scuro, vicino al blu"],
            ["Prugna / Melanzana", '#8E4585 / #614051', "Scuro e caldo"],
            ["Lilla / Malva / Lavanda", "#C8A2C8 / #E0B0FF / #E6E6FA", "Chiaro e tenue"],
          ]}
        />
        <p className={p}>
          {"Vuoi uno sfondo viola vivace? Scegli Violetto. Per uno sfondo viola scuro, scegli Indaco o Melanzana; per uno chiaro, Lavanda."}</p>
      </Section>
      <Section wide id="design-heading" title={"Design di sfondo viola d’effetto"}>
        <ul className={ul}>
          <li>{"Per uno sfondo viola d’effetto in un solo colore, scegli Indaco o Violetto e aggiungi sopra testo o forme chiare."}</li>
          <li>
            {"Per un viola che sfuma nel rosa, scegli lo stile Foschia viola nello"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Sfondo sfumato"}</Link>{"."}</li>
          <li>
            {"Per linee luminose sul nero, scegli Blu e viola nello"}{' '}
            <Link href="/backgrounds/neon-background" className={link}>{"Sfondo neon"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Immagini di sfondo viola HD, gratis"}>
        <p className={p}>
          {"Ogni sfondo viola si scarica gratis come PNG senza perdita: 1080p HD, 2K, 4K, Telefono (1080 × 2400) per sfondi e storie, o una dimensione personalizzata fino a 8192 × 8192 per miniature e banner. Ti serve una luce viola invece di un’immagine? Usa lo"}{' '}
          <Link href="/purple-screen" className={link}>{"Schermo Viola"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
