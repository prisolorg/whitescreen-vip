import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Graph Paper (it), translated from the English GraphPaperGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GraphPaperGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Carta a quadretti: mostra la griglia a schermo intero o scaricala"}>
        <p className={p}>
          {"Carta a quadretti gratuita, detta anche carta millimetrata o carta quadrettata: linee sottili attorno a ogni quadretto e una linea più spessa ogni 5 quadretti, come in un quaderno di matematica."}</p>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo con la griglia", "Premi Schermo intero, tocca due volte l’anteprima o premi F"],
            ["Cambiare il colore della griglia", "Scegli Griglia blu, verde, grigia, rosa o scura, oppure Blocco giallo dal menu Stile"],
            ["Salvarla o stamparla", "Premi Scarica PNG, poi scegli una dimensione"],
            ["Usare la griglia in una pagina web", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>{"Anteprima, download e CSS usano lo stile scelto. Senza registrazione né filigrana."}</p>
      </Section>
      <Section wide id="print-heading" title={"Carta a quadretti da stampare: su Letter o A4"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Premi Scarica PNG e inserisci una dimensione personalizzata: 2550 × 3300 per il formato Letter o 2480 × 3508 per l’A4."}</li>
          <li>{"Apri l’immagine e stampala con Adatta alla pagina."}</li>
          <li>{"Scegli Griglia grigia per una pagina neutra o Griglia blu per il classico aspetto da quaderno."}</li>
        </ol>
        <p className={p}>
          {"Non c’è un download PDF della carta a quadretti. Per ottenere un PDF, scegli Salva come PDF nella finestra di stampa invece di una stampante."}</p>
      </Section>
      <Section wide id="online-heading" title={"Carta a quadretti online: disegna, ricalca o usala come sfondo"}>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Disegno e ricalco:"}</strong> {"vai a schermo intero, alza la luminosità e appoggia un foglio sottile su un tablet per ricalcare lungo la griglia, o prepara pixel art e lettering."}</li>
          <li>
            <strong className="text-foreground">{"Immagini e sfondi:"}</strong> {"salva un’immagine di carta a quadretti in 1080p o 4K per slide e video, o in formato Telefono come sfondo."}</li>
        </ul>
      </Section>
      <Section wide id="size-heading" title={"Dimensione dei quadretti: quanto sono grandi?"}>
        <p className={p}>
          {"La griglia si adatta all’immagine: ci sono sempre circa 54 quadretti piccoli sul lato corto, con una linea spessa ogni 5. Stampata su Letter o A4, ogni quadretto misura circa 4 mm, una buona misura per i compiti di matematica."}</p>
        <p className={p}>
          {"Le linee non hanno una misura fissa: per una carta a quadretti esatta da 5 mm o 1 cm, usa un modello con misure precise."}</p>
      </Section>
      <Section wide id="blank-heading" title={"Carta a quadretti bianca: una griglia senza numeri"}>
        <p className={p}>
          {"La griglia non ha assi, numeri né etichette. Traccia i tuoi assi per un grafico a linee, a barre o un piano cartesiano, o lasciala vuota per gli appunti. Per una pagina liscia senza linee, usa lo"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Sfondo bianco"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
