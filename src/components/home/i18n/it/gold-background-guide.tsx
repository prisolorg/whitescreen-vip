import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Gold Background (it), translated from the English GoldBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GoldBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo dorato: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo d’oro", "Premi Schermo intero, tocca due volte l’anteprima o premi F (Esc per uscire)"],
            ["Scegliere un tipo di oro", "Scegline uno dal menu Stile, come Oro brillante, Oro rosa o Oro bianco"],
            ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli una dimensione"],
            ["Dare a una pagina web uno sfondo dorato", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Un oro in tinta unita sembra senape: per questo ogni sfondo dorato qui è una sfumatura diagonale dall’ombra a un riflesso luminoso e ritorno. Questo cambio di luce gli dà l’aspetto del metallo. Anteprima, download e CSS seguono lo stile scelto, gratis e senza filigrana."}</p>
      </Section>
      <Section wide id="golden-heading" title={"Sfondo dorato o sfondo oro?"}>
        <p className={p}>
          {"Sono la stessa cosa: «dorato» e «oro» indicano il colore caldo e lucente del metallo. Ogni stile di questa pagina funziona come sfondo dorato per inviti, attestati, slide di festa e schermi per eventi. Un testo marrone scuro o nero è il più leggibile sopra."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Sfondo dorato in HD e PNG 4K"}>
        <p className={p}>
          {"Ogni sfondo dorato si scarica in 1080p HD, 2K, 4K, Telefono (1080 × 2400) o una dimensione personalizzata fino a 8192 × 8192. Il PNG è senza perdita: uno sfondo dorato resta liscio quando lo ingrandisci per un banner o una stampa."}</p>
      </Section>
      <Section wide id="styles-heading" title={"Stili di sfondo dorato: chiaro, scuro e oro rosa"}>
        <Table
          caption={"Stili di oro nel menu Stile"}
          head={["Stile", "Aspetto", "Ideale per"]}
          rows={[
            ["Oro classico (predefinito)", "Oro intenso con un riflesso chiaro", "La maggior parte dei design"],
            ["Oro brillante", "Oro giallo, il più brillante", "Schermi per feste e premiazioni"],
            ["Oro champagne", "Dorato chiaro e tenue", "Matrimoni, biglietti eleganti"],
            ["Oro antico", "Oro scuro, bordi bruni", "Look vintage e formali"],
            ["Oro rosa", "Oro con una nota rosa", "Bellezza, moda, compleanni"],
            ["Oro bianco", "Oro chiaro, quasi argento", "Design puliti e moderni"],
          ]}
        />
      </Section>
      <Section wide id="design-heading" title={"Idee di design elegante con uno sfondo dorato"}>
        <ul className={ul}>
          <li>{"Metti un testo scuro su Oro champagne per un invito o un attestato elegante."}</li>
          <li>{"Usa Oro antico dietro un logo bianco; il bianco si legge bene sui suoi angoli più scuri."}</li>
          <li>
            {"Per un colore unito e vivace invece del metallo, prova lo "}<Link href="/backgrounds/yellow-background" className={link}>{"Sfondo giallo"}</Link>{' '}
            {"o il più tenue "}<Link href="/backgrounds/beige-background" className={link}>{"Sfondo beige"}</Link>{"."}</li>
        </ul>
      </Section>
    </div>
  )
}
