import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Background (it), translated from the English GreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo verde: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di verde", "Premi Schermo intero, tocca due volte l’anteprima o premi F (Esc per uscire)"],
            ["Scegliere una tonalità di verde", "Scegline una dal menu Tonalità, come Smeraldo, Verde chiaro o Verde scuro"],
            ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli una dimensione"],
            ["Dare a una pagina web uno sfondo verde", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Anteprima, download e CSS usano la tonalità scelta. Ogni PNG è uno sfondo verde in tinta unita, senza filigrana né registrazione. È un verde decorativo e rilassante; per rimuovere lo sfondo di un video, usa invece lo"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Sfondo green screen"}</Link> {"."}</p>
      </Section>
      <Section wide id="images-heading" title={"Sfondo verde HD: scarica un PNG ad alta risoluzione"}>
        <p className={p}>{"Scarica gratis un’immagine di sfondo verde HD in una di queste dimensioni:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) e 2K (2560 × 1440) per slide, video e fotoritocco."}</li>
          <li>{"4K (3840 × 2160) quando ti serve uno sfondo verde ad alta risoluzione per stampe o TV."}</li>
          <li>{"Telefono (1080 × 2400) per uno sfondo verde del telefono o di una storia."}</li>
          <li>{"Una dimensione personalizzata fino a 8192 × 8192 per banner, striscioni stampati e miniature."}</li>
        </ul>
        <p className={p}>{"Ogni file è un PNG senza perdita: il verde resta nitido e uniforme quando ci lavori sopra."}</p>
      </Section>
      <Section wide id="design-heading" title={"Idee di design per sfondo verde: look d’effetto ed eleganti"}>
        <ul className={ul}>
          <li>{"Elegante: scegli Verde caccia o Verde scuro e aggiungi un testo bianco o dorato per inviti e attestati."}</li>
          <li>{"Fresco e naturale: scegli Smeraldo o Verde prato per locandine eco, salute o giardinaggio."}</li>
          <li>
            {"Sfondo verde sfumato d’effetto: scegli lo stile Foresta nello"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Sfondo sfumato"}</Link>{", che fonde un verde petrolio scuro in un verde tenue."}</li>
          <li>
            {"Verde misto ad altri colori tenui: lo stile Mix menta dello"}{' '}
            <Link href="/backgrounds/pastel-background" className={link}>{"Sfondo pastello"}</Link> {"fonde menta, lavanda e pesca."}</li>
        </ul>
      </Section>
      <Section wide id="shades-heading" title={"Sfondo verde chiaro e altre tonalità di sfondo verde"}>
        <Table
          caption={"Tonalità di verde nel menu Tonalità"}
          head={["Tonalità", "Hex", "Aspetto"]}
          rows={[
            ["Verde (predefinito)", '#16A34A', "Verde foglia fresco"],
            ["Verde chiaro", "#90EE90", "Sfondo verde chiaro e tenue"],
            ["Pistacchio", '#93C572', "Verde pistacchio smorzato"],
            ["Verde lime / Verde prato", "#32CD32 / #4CBB17", "Vivace e allegro"],
            ["Smeraldo / Menta", "#50C878 / #3EB489", "Verde fresco, leggermente bluastro"],
            ["Verde foresta / Verde caccia / Verde scuro", '#228B22 / #355E3B / #006400', "Profondo e tranquillo"],
            ["Oliva", '#808000', "Verde-giallo terroso"],
          ]}
        />
        <p className={p}>
          {"Per uno sfondo verde chiaro, scegli Verde chiaro; per uno sfondo verde pistacchio, scegli Pistacchio. Usa testo scuro su entrambi. Per un look più scuro, scegli Verde scuro o Verde caccia con testo bianco."}</p>
      </Section>
      <Section wide id="white-heading" title={"Sfondo verde con bianco: look verde e bianco"}>
        <p className={p}>
          {"Questa pagina crea un solo verde unito. Per uno sfondo verde e bianco, scarica un PNG verde e aggiungi testo, una cornice o forme bianche nel tuo editor, oppure premi Copia CSS e metti un testo bianco sulla tua pagina web. Per un look soprattutto bianco con un tocco di verde, scegli Verde chiaro, o parti dallo"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Sfondo bianco"}</Link> {"e aggiungi il verde sopra."}</p>
      </Section>
    </div>
  )
}
