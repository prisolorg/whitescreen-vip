import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Beige Background (de), translated from the English BeigeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BeigeBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Beiger Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm beige füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F (Esc beendet)"],
            ["Einen Beigeton wählen", "Wähle einen im Menü „Farbton“, etwa Creme, Champagner oder Hellbraun"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“: 1080p, 2K, 4K, Smartphone (1080 × 2400) oder eine eigene Größe"],
            ["Den Hintergrund einer Webseite beige machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Vorschau, Download und CSS folgen dem gewählten Farbton. Jeder beige Hintergrund ist eine flache Farbe, gespeichert als kostenloses, verlustfreies PNG ohne Wasserzeichen. Sein warmer, papierartiger Ton wirkt weicher als reines Weiß, daher ist ein beiger Hintergrund eine ruhige Basis zum Lesen, für Hintergrundbilder und Designs."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Beiger Hintergrund: Hell, Creme und Hellbraun"}>
        <Table
          caption={"Beigetöne im Menü „Farbton“"}
          head={["Farbton", "Hex", "Wirkung"]}
          rows={[
            ["Beige (Standard)", "#EADBC8", "Warmer Sand, wie Papier"],
            ["Klassisches Beige", "#F5F5DC", "Sehr hell, leicht grünlich"],
            ["Champagner / Mandel", "#F7E7CE / #EFDECD", "Hellbeige, weich und warm"],
            ["Creme", "#FFFDD0", "Blass und buttrig"],
            ["Hellbraun", '#D2B48C', "Tiefer, hellbraun"],
            ["Khaki / Sand", '#C3B091 / #C2B280', "Erdig und gedeckt"],
          ]}
        />
        <p className={p}>
          {"Jeder beige Farbhintergrund hier ist ein flacher Ton. Für einen hellbeigen Hintergrund wähle Champagner oder Creme. Für einen ästhetischen beigen Hintergrund passen Mandel und Hellbraun gut zu dunkelbrauner Schrift und schlichten Strichzeichnungen; für einen weichen Farbübergang sieh dir den"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Ästhetischen Hintergrund"}</Link>{"an."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Schlichter beiger Hintergrund: Einsatzideen"}>
        <ul className={ul}>
          <li>{"Lesen und Schreiben: Ein schlichter beiger Hintergrund hinter einem Dokument kann sanfter wirken als grelles Weiß."}</li>
          <li>{"Schrift darauf: Schwarz, Anthrazit und Dunkelbraun sind gut lesbar; weiße Schrift ist schwer zu sehen."}</li>
          <li>{"Design-Basis: Volltonbeige passt zu Einladungen, Speisekarten, Zitaten und minimalistischen Hintergrundbildern."}</li>
        </ul>
        <p className={p}>
          {"Du brauchst ein klareres Neutral? Nimm den "}<Link href="/backgrounds/white-background" className={link}>{"Weißen Hintergrund"}</Link>{"oder den"}{' '}
          <Link href="/" className={link}>{"Weißen Bildschirm"}</Link> {"für helles weißes Licht."}</p>
      </Section>
    </div>
  )
}
