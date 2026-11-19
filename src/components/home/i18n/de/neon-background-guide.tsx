import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Neon Background (de), translated from the English NeonBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function NeonBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Neon-Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm mit Neonglühen füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F (Esc beendet)"],
            ["Neonfarben wählen", "Wähle ein Paar im Menü „Stil“, etwa Blau & Lila oder Limette & Magenta"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“: 1080p, 2K, 4K, Smartphone (1080 × 2400) oder eine eigene Größe"],
            ["Den Hintergrund einer Webseite neon machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Jeder Neon-Hintergrund besteht aus zwei leuchtenden Farbwolken auf fast schwarzem Grund, wie Neonröhren in einem dunklen Raum. Vorschau, Download und CSS folgen dem gewählten Stil. Jeder Neon-Hintergrund ist ein kostenloses, verlustfreies PNG ohne Wasserzeichen. Setze Text und Symbole auf die dunkleren Bereiche, dort bleiben sie gut lesbar."}</p>
      </Section>
      <Section wide id="light-heading" title={"Neon-Hintergrund als Licht für Zimmer, Streams und Storys"}>
        <ul className={ul}>
          <li>{"Zeige den Neon-Hintergrund im Vollbild auf einem Fernseher oder Monitor in einem dunklen Raum, als Neonlicht hinter Schreibtisch, Stream oder Party."}</li>
          <li>{"Für eine Instagram-Story oder ein Handy-Hintergrundbild lade die Größe Smartphone (1080 × 2400); sie ist auf HD-Handybildschirmen scharf."}</li>
          <li>
            {"Du willst stattdessen ein rundes Licht im Gesicht? Das "}<Link href="/ring-light" className={link}>{"Ringlicht Online"}</Link> {"macht deinen Bildschirm zu einem weißen, rosa, blauen oder lila Ringlicht."}</li>
        </ul>
      </Section>
      <Section wide id="colors-heading" title={"Neon-Hintergrund: die Farben"}>
        <Table
          caption={"Neonstile im Menü „Stil“"}
          head={["Stil", "Leuchtfarben", "Stimmung"]}
          rows={[
            ["Cyan & Pink (Standard)", "Elektrisches Cyan, knalliges Pink", "Klassisch retro-futuristisch"],
            ["Blau & Lila", "Leuchtendes Blau, Violett", "Kühle Großstadtnacht"],
            ["Limette & Magenta", "Giftgrün, Magenta", "Laut und verspielt"],
            ["Orange & Blau", "Orange, Himmelblau", "Warmes Abendleuchten"],
            ["Rot & Aqua", "Rot, Aqua", "Kräftig und dramatisch"],
          ]}
        />
        <p className={p}>
          {"Alle fünf Neon-Hintergründe haben denselben fast schwarzen Grund. Für eine ruhige Farbe statt eines bunten Neon-Hintergrunds probiere den"}{' '}
          <Link href="/backgrounds/purple-background" className={link}>{"Lila Hintergrund"}</Link> {"oder den"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Schwarzen Hintergrund"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
