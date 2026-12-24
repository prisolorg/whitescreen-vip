import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Beige Background (it), translated from the English BeigeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BeigeBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo beige: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di beige", "Premi Schermo intero, tocca due volte l’anteprima o premi F (Esc per uscire)"],
            ["Scegliere una tonalità di beige", "Scegline una dal menu Tonalità, come Crema, Champagne o Cuoio"],
            ["Salvarlo come immagine", "Premi Scarica PNG: 1080p, 2K, 4K, Telefono (1080 × 2400) o una dimensione personalizzata"],
            ["Dare a una pagina web uno sfondo beige", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Anteprima, download e CSS seguono la tonalità scelta. Ogni sfondo beige è un solo colore unito, salvato come PNG gratis, senza perdita e senza filigrana. Il suo tono caldo, simile alla carta, sembra più morbido del bianco puro: uno sfondo beige è una base tranquilla per leggere, per gli sfondi e per il design."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Colori di sfondo beige: chiaro, crema e cuoio"}>
        <Table
          caption={"Tonalità di beige nel menu Tonalità"}
          head={["Tonalità", "Hex", "Aspetto"]}
          rows={[
            ["Beige (predefinito)", "#EADBC8", "Sabbia calda, come la carta"],
            ["Beige classico", "#F5F5DC", "Chiarissimo, leggermente verdognolo"],
            ["Champagne / Mandorla", "#F7E7CE / #EFDECD", "Beige chiaro, morbido e caldo"],
            ["Crema", "#FFFDD0", "Pallido e burroso"],
            ["Cuoio", '#D2B48C', "Più profondo, marrone chiaro"],
            ["Kaki / Sabbia", '#C3B091 / #C2B280', "Terroso e smorzato"],
          ]}
        />
        <p className={p}>
          {"Ogni sfondo color beige qui è una tinta unita. Per uno sfondo beige chiaro, scegli Champagne o Crema. Per uno sfondo beige estetico, Mandorla e Cuoio stanno bene con testo marrone scuro e semplici disegni al tratto; per una fusione morbida di colori, vedi lo"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Sfondo estetico"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Usi dello sfondo beige in tinta unita"}>
        <ul className={ul}>
          <li>{"Lettura e scrittura: uno sfondo beige unito dietro un documento può sembrare più morbido del bianco brillante."}</li>
          <li>{"Testo sopra: nero, antracite e marrone scuro si leggono bene; il testo bianco è difficile da vedere."}</li>
          <li>{"Base per il design: il beige unito è adatto a inviti, menu, citazioni e sfondi minimal."}</li>
        </ul>
        <p className={p}>
          {"Ti serve un neutro più nitido? Usa lo "}<Link href="/backgrounds/white-background" className={link}>{"Sfondo bianco"}</Link>{", oppure lo"}{' '}
          <Link href="/" className={link}>{"Schermo bianco"}</Link> {"per una luce bianca intensa."}</p>
      </Section>
    </div>
  )
}
