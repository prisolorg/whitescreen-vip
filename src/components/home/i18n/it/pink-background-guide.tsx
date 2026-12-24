import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pink Background (it), translated from the English PinkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PinkBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo rosa: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di rosa", "Premi Schermo intero, tocca due volte l’anteprima o premi F"],
            ["Scegliere una tonalità di rosa", "Scegline una dal menu Tonalità, come Rosa acceso, Rosa baby o Rosa pastello"],
            ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli una dimensione"],
            ["Dare a una pagina web uno sfondo rosa", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Anteprima, download e CSS usano la tonalità scelta. Ogni PNG è uno sfondo rosa in tinta unita, senza filigrana né registrazione."}</p>
      </Section>
      <Section wide id="wallpaper-heading" title={"Sfondo rosa come sfondo per telefono e computer"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Scegli la tua tonalità dal menu Tonalità."}</li>
          <li>{"Premi Scarica PNG e scegli Telefono (1080 × 2400), oppure 1080p o 4K per un computer."}</li>
          <li>{"Impostalo come sfondo rosa nelle impostazioni dello schermo o dello sfondo del dispositivo."}</li>
        </ol>
      </Section>
      <Section wide id="shades-heading" title={"Tonalità di sfondo rosa: acceso, baby e chiaro"}>
        <Table
          caption={"Tonalità di rosa nel menu Tonalità"}
          head={["Tonalità", "Hex", "Aspetto"]}
          rows={[
            ["Rosa (predefinito)", '#F472B6', "Vivace e caldo"],
            ["Rosa acceso", "#FF69B4", "Deciso e giocoso"],
            ["Rosa intenso", "#FF1493", "Brillante, vicino al magenta"],
            ["Rosa baby", '#F4C2C2', "Tenue e delicato"],
            ["Rosa pastello", "#FFD1DC", "Pallido e rilassante"],
          ]}
        />
        <p className={p}>
          {"Per una pagina ancora più pallida, lo "}<Link href="/backgrounds/light-pink-background" className={link}>{"sfondo rosa chiaro"}</Link>{' '}
          {"ha la sua serie di tonalità tenui."}</p>
      </Section>
      <Section wide id="aesthetic-heading" title={"Sfondo rosa estetico: look carini e delicati"}>
        <ul className={ul}>
          <li>{"Per uno sfondo rosa estetico e carino in un solo colore, scegli Rosa baby, Rosa pastello o Rosa cipria."}</li>
          <li>
            {"Per un rosa che sfuma nella pesca o nella lavanda, scegli lo stile Zucchero filato o Sogno di pesca nello"}{' '}
            <Link href="/backgrounds/aesthetic-background" className={link}>{"Sfondo estetico"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Immagini e design di sfondo rosa in HD"}>
        <p className={p}>
          {"Tutti gli sfondi rosa si scaricano come PNG senza perdita, nitidi a ogni dimensione: 1080p HD, 2K, 4K, Telefono o una dimensione personalizzata fino a 8192 × 8192 per storie, banner e slide. Aggiungi testo o forme in qualsiasi app di grafica."}</p>
      </Section>
    </div>
  )
}
