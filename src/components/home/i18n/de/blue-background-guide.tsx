import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Blue Background (de), translated from the English BlueBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlueBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Blauer Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm blau füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F"],
            ["Einen Blauton wählen", "Wähle einen im Menü „Farbton“, etwa Marineblau, Königsblau oder Himmelblau"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle eine Größe"],
            ["Den Hintergrund einer Webseite blau machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Vorschau, Download und CSS übernehmen den gewählten Farbton. Jedes PNG ist ein schlichter blauer Hintergrund in einer Farbe, ohne Wasserzeichen und ohne Anmeldung."}</p>
      </Section>
      <Section wide id="images-heading" title={"Blauer Hintergrund als Bild: HD, 4K und Handy-Größen"}>
        <p className={p}>{"Speichere ein Bild mit blauem Hintergrund in jeder dieser Größen:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) und 2K (2560 × 1440) für Folien, Videos und die meisten Monitore."}</li>
          <li>{"4K (3840 × 2160) für Fernseher, Videoschnitt und hochauflösende Drucke."}</li>
          <li>{"Smartphone (1080 × 2400) für einen blauen Hintergrund auf Sperr- oder Startbildschirm."}</li>
          <li>{"Eine eigene Größe bis 8192 × 8192 für Posts, Banner oder einen Hintergrund in der Bildbearbeitung."}</li>
        </ul>
      </Section>
      <Section wide id="design-heading" title={"Blauer Hintergrund im Design: Farbtöne und Verläufe"}>
        <Table
          caption={"Blautöne im Menü „Farbton“"}
          head={["Farbton", "Hex", "Wirkung"]}
          rows={[
            ["Blau (Standard)", "#0066FF", "Hell und klar"],
            ["Reines Blau", "#0000FF", "Das satteste Blau, das ein Bildschirm zeigt"],
            ["Königsblau", '#4169E1', "Satt und freundlich"],
            ["Marineblau", '#000080', "Dunkel und seriös"],
            ["Himmelblau", "#87CEEB", "Hell und ruhig"],
          ]}
        />
        <p className={p}>
          {"Du willst blaue Hintergründe mit mehr als einer Farbe? Wähle den Stil Ozean oder Nacht beim"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Verlaufshintergrund"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
