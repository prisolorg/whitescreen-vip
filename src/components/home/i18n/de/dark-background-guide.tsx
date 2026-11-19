import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Dark Background (de), translated from the English DarkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function DarkBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Dunkler Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm dunkel füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F (Esc beendet)"],
            ["Wählen, wie dunkel", "Wähle einen Farbton im Menü „Farbton“, etwa Anthrazit, Stahlgrau oder Pechschwarz"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle eine Größe"],
            ["Den Hintergrund einer Webseite dunkel machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Jeder dunkle Hintergrund ist eine flache, schlichte Farbe. Vorschau, Download und CSS folgen dem gewählten Farbton, und jeder dunkle Hintergrund ist ein kostenloses PNG ohne Wasserzeichen. Er dimmt nachts einen zweiten Monitor, hält den Desktop ruhig und lässt hellen Text und Fotos hervortreten."}</p>
      </Section>
      <Section wide id="design-heading" title={"Dunkler Hintergrund im Design: coole Ideen"}>
        <ul className={ul}>
          <li>{"Für ein schwarzes Hintergrund-Design starte mit einem schlichten dunklen Ton und füge ein helles Element hinzu: weiße oder goldene Schrift, ein Logo oder eine dünne farbige Linie."}</li>
          <li>{"Anthrazit und Stahlgrau haben einen Hauch Blau, der neben Cyan, Petrol oder Weiß modern wirkt."}</li>
          <li>
            {"Für Leuchten auf dunklem Grund bringt der "}<Link href="/backgrounds/neon-background" className={link}>{"Neon-Hintergrund"}</Link> {"Schwarz mit Cyan, Pink, Lila oder Limette zum Strahlen."}</li>
        </ul>
      </Section>
      <Section wide id="black-heading" title={"Dunkler Hintergrund oder schwarzer Hintergrund?"}>
        <p className={p}>
          {"Ein dunkler Hintergrund ist hier ein sehr dunkles Grau, von #121212 bis #36454F, kein reines Schwarz. Grau lässt Schatten, Ränder und dunkle Fotos sichtbar, und weiße Schrift blendet weniger. Für echtes Schwarz #000000, bei dem OLED-Pixel sich komplett abschalten, nimm den"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Schwarzen Hintergrund"}</Link>{"."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Dunkler Hintergrund in HD und als 4K-PNG"}>
        <p className={p}>
          {"„PNG herunterladen“ bietet 1080p HD, 2K, 4K, Smartphone (1080 × 2400) oder eine eigene Größe bis 8192 × 8192. Die Datei ist verlustfrei, ein dunkler Hintergrund als PNG bleibt also sauber, ohne die fleckigen Blöcke, die komprimierte dunkle Bilder oft zeigen."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Dunkler Hintergrund: Farben und Dark-Theme-Grau"}>
        <Table
          caption={"Dunkle Töne im Menü „Farbton“"}
          head={["Farbton", "Hex", "Wirkung"]}
          rows={[
            ["Dark-Mode-Grau (Standard)", '#121212', "Das Dark-Theme-Grau, das viele Apps nutzen"],
            ["Nachtschwarz / Rosinenschwarz", '#1B1B1B / #242124', "Fast schwarz, weich"],
            ["Pechschwarz / Onyx", '#343434 / #353839', "Tiefes neutrales Grau"],
            ["Stahlgrau / Anthrazit", '#2A3439 / #36454F', "Dunkelgrau mit kühlem Blaustich"],
            ["Dunkles Schiefergrau", '#2F4F4F', "Dunkles Graugrün"],
          ]}
        />
      </Section>
      <Section wide id="uses-heading" title={"Dunkler Hintergrund für Bildbearbeitung, Storys und Thumbnails"}>
        <ul className={ul}>
          <li>{"Bildbearbeitung: Ein dunkler Hintergrund hinter einem freigestellten Produkt oder Porträt macht Farben und Kanten leicht beurteilbar."}</li>
          <li>{"Instagram-Story oder Handy-Hintergrundbild: lade die Größe Smartphone (1080 × 2400)."}</li>
          <li>{"Thumbnails, Banner und Folien: lade 1080p oder 4K und setze kräftige helle Schrift darauf."}</li>
        </ul>
      </Section>
    </div>
  )
}
