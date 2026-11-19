import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Yellow Background (de), translated from the English YellowBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function YellowBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Gelber Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm gelb füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F"],
            ["Einen Gelbton wählen", "Wähle einen im Menü „Farbton“, etwa Zitronengelb, Gold oder Hellgelb"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle eine Größe"],
            ["Den Hintergrund einer Webseite gelb machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Vorschau, Download und CSS übernehmen den gewählten Farbton. Jedes PNG ist ein schlichter gelber Hintergrund in einer einzigen Farbe, ohne Wasserzeichen und ohne Anmeldung."}</p>
      </Section>
      <Section wide id="images-heading" title={"Gelber Hintergrund in HD: 1080p, 4K und Handy-Größen"}>
        <p className={p}>{"Speichere gelbe Hintergründe als verlustfreie PNGs mit sauberer, gleichmäßiger Farbe:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) und 2K (2560 × 1440) für Folien, Thumbnails und Videos."}</li>
          <li>{"4K (3840 × 2160) für Fernseher und Videoschnitt."}</li>
          <li>{"Smartphone (1080 × 2400) als Hintergrundbild für Sperr- oder Startbildschirm."}</li>
          <li>{"Eine eigene Größe bis 8192 × 8192 für Banner, Posts oder einen Hintergrund in der Bildbearbeitung."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Hellgelber Hintergrund: sanfte, blasse Töne"}>
        <p className={p}>
          {"Für einen hellgelben Hintergrund öffnest du das Menü „Farbton“ und wählst Hellgelb (#FFFFE0), den blassesten Ton, oder Pastellgelb (#FDFD96), einen weichen Butterton. Auf beiden lässt sich dunkle Schrift gut lesen."}</p>
      </Section>
      <Section wide id="design-heading" title={"Gelber Hintergrund im Design: golden, leuchtend und gemischt"}>
        <Table
          caption={"Gelbtöne im Menü „Farbton“"}
          head={["Farbton", "Hex", "Wirkung"]}
          rows={[
            ["Gelb (Standard)", "#FACC15", "Warm und sonnig"],
            ["Reines Gelb", "#FFFF00", "Das hellste Gelb, das ein Bildschirm zeigt"],
            ["Zitronengelb", "#FFF700", "Frisch und spritzig"],
            ["Gold", "#FFD700", "Golden und satt"],
            ["Bernstein", "#FFBF00", "Tiefer, fast orange"],
          ]}
        />
        <p className={p}>
          {"Du willst einen gelben Hintergrund mit Weiß oder anderen sanften Farben? Wähle den Stil Zitrone-Mint beim"}{' '}
          <Link href="/backgrounds/pastel-background" className={link}>{"Pastell-Hintergrund"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
