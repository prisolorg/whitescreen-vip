import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pastel Background (it), translated from the English PastelBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PastelBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo pastello: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempire lo schermo di pastello", "Premi Schermo intero, tocca due volte l’anteprima o premi F (Esc per uscire)"],
            ["Scegliere un mix pastello", "Scegline uno dal menu Stile, come Mix azzurro baby o Cielo rosa"],
            ["Salvarlo come immagine", "Premi Scarica PNG: 1080p, 2K, 4K, Telefono (1080 × 2400) o una dimensione personalizzata"],
            ["Dare a una pagina web uno sfondo pastello", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Ogni sfondo pastello è una morbida fusione diagonale di tre colori tenui. Anteprima, download e CSS seguono lo stile scelto, e ogni PNG è gratis, senza perdita e senza filigrana. Un testo grigio scuro o blu navy si legge bene sopra, quindi uno sfondo pastello è facile da usare per agende, inviti, slide e sfondi."}</p>
      </Section>
      <Section wide id="colors-heading" title={"Colori e mix di sfondo pastello"}>
        <Table
          caption={"Stili pastello nel menu Stile"}
          head={["Stile", "Colori pastello", "Atmosfera"]}
          rows={[
            ["Mix menta (predefinito)", "Menta, lavanda, pesca", "Fresco ed equilibrato"],
            ["Mix azzurro baby", "Azzurro baby, lilla, rosa cipria", "Calmo e arioso"],
            ["Limone menta", "Limone, menta, azzurro tenue", "Luminoso e solare"],
            ["Pesca lilla", "Pesca, lilla, verde acqua", "Caldo e delicato"],
            ["Cielo rosa", "Rosa pastello, crema, azzurro polvere", "Tenue e dolce"],
          ]}
        />
        <p className={p}>
          {"I colori pastello sono tinte mescolate con molto bianco: luminose ma poco sature. Ogni sfondo pastello qui sotto ne fonde tre in un unico sfondo color pastello. Per uno sfondo pastello colorato con più rosa, prova lo stile Zucchero filato o Sogno di pesca nello"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Sfondo estetico"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Sfondo pastello in tinta unita"}>
        <p className={p}>{"Vuoi uno sfondo pastello unito senza fusione? Queste tonalità singole si trovano nelle pagine dei colori uniti:"}</p>
        <ul className={ul}>
          <li>
            {"Rosa pastello o Rosa baby nello "}<Link href="/backgrounds/pink-background" className={link}>{"Sfondo rosa"}</Link>
          </li>
          <li>
            {"Giallo pastello o Giallo chiaro nello "}<Link href="/backgrounds/yellow-background" className={link}>{"Sfondo giallo"}</Link>
          </li>
          <li>
            {"Lavanda o Lilla nello "}<Link href="/backgrounds/purple-background" className={link}>{"Sfondo viola"}</Link>
          </li>
          <li>
            {"Azzurro baby o Celeste nello "}<Link href="/backgrounds/blue-background" className={link}>{"Sfondo blu"}</Link>
          </li>
        </ul>
      </Section>
    </div>
  )
}
