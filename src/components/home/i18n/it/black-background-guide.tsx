import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Black Background (it), translated from the English BlackBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlackBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo nero: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di nero", "Premi Schermo intero, tocca due volte l’anteprima o premi F"],
            ["Scegliere una tonalità di nero", "Scegline una dal menu Tonalità (Nero puro è quella predefinita)"],
            ["Uscire dallo schermo intero", "Premi Esc o la X nell’angolo"],
            ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli 1080p, 2K, 4K, Telefono o una dimensione personalizzata"],
            ["Usare il nero in una pagina web o in un’app", "Premi Copia CSS per copiare background: #000000;"],
          ]}
        />
        <p className={p}>
          {"Ogni download è un PNG senza perdita di nero uniforme, senza rumore né filigrana. Per tenere uno schermo nero acceso per ore, usa lo "}<Link href="/black-screen" className={link}>{"Schermo Nero"}</Link>{", che può impedire allo schermo di andare in standby."}</p>
        <p className={p}>{"Niente da installare, nessuna registrazione. Aggiungi la pagina ai preferiti e avrai uno sfondo nero a portata di tocco su qualsiasi dispositivo."}</p>
      </Section>
      <Section wide id="pure-heading" title={"Sfondo nero pieno: #000000 puro da bordo a bordo"}>
        <p className={p}>
          {"Il colore è il nero puro, il valore più scuro che uno schermo possa mostrare. A schermo intero, uno sfondo nero puro copre ogni pixel, senza barre né schede."}</p>
        <Table
          caption={"Codici colore del nero puro"}
          head={["Formato", "Valore"]}
          rows={[
            ["HEX", '#000000'],
            ["RGB", "rgb(0, 0, 0)"],
            ["HSL", "hsl(0, 0%, 0%)"],
          ]}
        />
        <p className={p}>{"Quanto appare scuro uno sfondo nero pieno dipende dal tuo schermo:"}</p>
        <ul className={ul}>
          <li><strong className="text-foreground">{"OLED e AMOLED:"}</strong> {"completamente nero, perché i pixel si spengono."}</li>
          <li><strong className="text-foreground">{"LCD:"}</strong> {"grigio molto scuro in una stanza buia, perché la retroilluminazione resta accesa."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Sfondo nero morbido: un quasi-nero più rilassante"}>
        <p className={p}>
          {"Vuoi uno sfondo nero più morbido per gli occhi? Apri il menu Tonalità e scegli un quasi-nero come Nero notte (#1B1B1B) o Antracite (#36454F). Anteprima, download e CSS usano la tonalità scelta. Per altre tinte scure e morbide, vedi lo"}{' '}
          <Link href="/backgrounds/dark-background" className={link}>{"Sfondo scuro"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
