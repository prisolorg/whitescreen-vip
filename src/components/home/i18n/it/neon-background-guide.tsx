import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Neon Background (it), translated from the English NeonBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function NeonBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo neon: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di luce neon", "Premi Schermo intero, tocca due volte l’anteprima o premi F (Esc per uscire)"],
            ["Scegliere i colori neon", "Scegli una coppia dal menu Stile, come Blu e viola o Lime e magenta"],
            ["Salvarlo come immagine", "Premi Scarica PNG: 1080p, 2K, 4K, Telefono (1080 × 2400) o una dimensione personalizzata"],
            ["Dare a una pagina web uno sfondo neon", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Ogni sfondo neon è fatto di due nuvole di colore luminose su una base quasi nera, come tubi al neon che illuminano una stanza buia. Anteprima, download e CSS seguono lo stile scelto. Ogni sfondo neon è un PNG gratis e senza perdita, senza filigrana. Metti testo e icone sulle zone più scure, dove restano leggibili."}</p>
      </Section>
      <Section wide id="light-heading" title={"Sfondo neon come luce per camere, live e storie"}>
        <ul className={ul}>
          <li>{"Mostra lo sfondo neon a schermo intero su una TV o un monitor in una stanza buia, come luce neon dietro una scrivania, una live o una festa."}</li>
          <li>{"Per una storia di Instagram o uno sfondo del telefono, scarica il formato Telefono (1080 × 2400); è nitido sugli schermi HD."}</li>
          <li>
            {"Preferisci una luce rotonda sul viso? Il "}<Link href="/ring-light" className={link}>{"Ring Light Online"}</Link> {"trasforma il tuo schermo in un anello luminoso bianco, rosa, blu o viola."}</li>
        </ul>
      </Section>
      <Section wide id="colors-heading" title={"Colori dello sfondo neon"}>
        <Table
          caption={"Stili neon nel menu Stile"}
          head={["Stile", "Colori luminosi", "Atmosfera"]}
          rows={[
            ["Ciano e rosa (predefinito)", "Ciano elettrico, rosa acceso", "Retrofuturista classico"],
            ["Blu e viola", "Blu brillante, viola", "Città notturna fredda"],
            ["Lime e magenta", "Verde acido, magenta", "Chiassoso e giocoso"],
            ["Arancione e blu", "Arancione, celeste", "Bagliore caldo al tramonto"],
            ["Rosso e acqua", "Rosso, acqua", "Audace e drammatico"],
          ]}
        />
        <p className={p}>
          {"Tutti e cinque gli sfondi neon condividono la stessa base quasi nera. Per un solo colore tranquillo invece di uno sfondo neon colorato, prova lo"}{' '}
          <Link href="/backgrounds/purple-background" className={link}>{"Sfondo viola"}</Link> {"o lo"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Sfondo nero"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
