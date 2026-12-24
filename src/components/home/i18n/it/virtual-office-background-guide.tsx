import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Office Background for Zoom (it), translated from the English VirtualOfficeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function VirtualOfficeBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo ufficio per Zoom: scaricalo e aggiungilo"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Scegli un colore dal menu Stile, come Ardesia, Legno caldo o Studio navy."}</li>
          <li>{"Premi Scarica PNG e scegli 1080p. Corrisponde al formato 16:9 dell’immagine di una webcam."}</li>
          <li>{"Nella tua app video, apri le impostazioni dello sfondo, aggiungi un’immagine e seleziona il PNG."}</li>
        </ol>
        <p className={p}>
          {"Questo sfondo ufficio per Zoom è un set da studio essenziale, non la foto di una stanza: un alone di luce morbida dietro la testa che si scurisce verso i bordi. Senza scaffali, piante o finestre, lo sfondo virtuale non ha niente da ritagliare attorno a capelli e spalle, quindi in videochiamata resta pulito."}</p>
      </Section>
      <Section wide id="virtual-heading" title={"Sfondo ufficio virtuale per Zoom, Teams e Meet"}>
        <p className={p}>
          {"Lo stesso PNG funziona come sfondo ufficio virtuale in ogni app che ti permette di caricare un’immagine tua, compresi Teams e Google Meet. Per i contorni più puliti, siediti davanti a una parete uniforme con luce sul viso; un"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Sfondo green screen"}</Link> {"dietro di te dà il ritaglio più preciso."}</p>
      </Section>
      <Section wide id="professional-heading" title={"Sfondo ufficio professionale per le riunioni su Zoom"}>
        <Table
          caption={"Stili nel menu Stile"}
          head={["Stile", "Aspetto", "Ideale per"]}
          rows={[
            ["Ardesia (predefinito)", "Grigio antracite, centro morbido", "Riunioni formali, colloqui"],
            ["Grigio tenue", "Grigio chiaro", "Chiamate luminose e amichevoli"],
            ["Legno caldo", "Marrone caldo, come una stanza rivestita in legno", "Chiamate con clienti, ufficio accogliente"],
            ["Studio navy", "Blu profondo", "Riunioni aziendali e finanziarie"],
            ["Verde foresta", "Verde smorzato", "Chiamate di team tranquille"],
            ["Prugna", "Viola smorzato", "Lavoro creativo"],
          ]}
        />
        <ul className={ul}>
          <li>{"Per un colloquio di lavoro o uno sfondo formale, Ardesia o Studio navy sono i più seri."}</li>
          <li>{"Indossa un colore diverso dallo sfondo, così il contorno attorno a te resta netto."}</li>
        </ul>
      </Section>
      <Section wide id="home-heading" title={"Sfondo ufficio da casa per Zoom"}>
        <p className={p}>
          {"Lavori da casa? Questo sfondo ufficio per Zoom nasconde il bucato, la cucina e il corridoio dietro di te. La luce fa la differenza più grande sul realismo: metti una lampada o una finestra davanti a te, o usa la"}{' '}
          <Link href="/zoom-lighting" className={link}>{"Luce per Videochiamate"}</Link> {"su un secondo schermo per illuminare il viso."}</p>
      </Section>
      <Section wide id="free-heading" title={"Sfondo ufficio HD gratis per Zoom"}>
        <p className={p}>
          {"Ogni stile si scarica gratis come PNG senza perdita, senza registrazione né filigrana: 1080p HD, 2K, 4K o una dimensione personalizzata fino a 8192 × 8192. Premi Copia CSS per usare lo stesso set da ufficio in una pagina web."}</p>
      </Section>
    </div>
  )
}
