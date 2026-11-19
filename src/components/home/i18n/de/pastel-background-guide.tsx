import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pastel Background (de), translated from the English PastelBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PastelBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Pastell-Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm in Pastell füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F (Esc beendet)"],
            ["Eine Pastellmischung wählen", "Wähle eine im Menü „Stil“, etwa Babyblau-Mix oder Rosé-Himmel"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“: 1080p, 2K, 4K, Smartphone (1080 × 2400) oder eine eigene Größe"],
            ["Den Hintergrund einer Webseite pastellfarben machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Jeder Pastell-Hintergrund ist ein sanfter diagonaler Übergang aus drei blassen Farben. Vorschau, Download und CSS folgen dem gewählten Stil, und jedes PNG ist kostenlos, verlustfrei und ohne Wasserzeichen. Dunkelgraue oder marineblaue Schrift ist darauf gut lesbar, daher eignet sich ein Pastell-Hintergrund gut für Planer, Einladungen, Folien und Hintergrundbilder."}</p>
      </Section>
      <Section wide id="colors-heading" title={"Pastell-Hintergrund: Farben und Mischungen"}>
        <Table
          caption={"Pastellstile im Menü „Stil“"}
          head={["Stil", "Pastellfarben", "Wirkung"]}
          rows={[
            ["Mint-Mix (Standard)", "Mint, Lavendel, Pfirsich", "Frisch und ausgewogen"],
            ["Babyblau-Mix", "Babyblau, Flieder, Altrosa", "Ruhig und luftig"],
            ["Zitrone-Mint", "Zitrone, Mint, Hellblau", "Hell und sonnig"],
            ["Pfirsich-Flieder", "Pfirsich, Flieder, Meeresgrün", "Warm und sanft"],
            ["Rosé-Himmel", "Pastellrosa, Creme, Puderblau", "Süß und weich"],
          ]}
        />
        <p className={p}>
          {"Pastellfarben sind Farbtöne mit viel Weiß: hell, aber wenig gesättigt. Jeder Pastell-Hintergrund hier mischt drei davon zu einem Pastell-Farbhintergrund. Für einen bunten Pastell-Hintergrund mit mehr Rosa probiere den Stil Zuckerwatte oder Pfirsichtraum beim"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Ästhetischen Hintergrund"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Schlichter Pastell-Hintergrund in einer Farbe"}>
        <p className={p}>{"Du willst einen schlichten Pastell-Hintergrund ohne Übergang? Diese einzelnen Farbtöne findest du auf den Seiten mit Volltonfarben:"}</p>
        <ul className={ul}>
          <li>
            {"Pastellrosa oder Babyrosa beim "}<Link href="/backgrounds/pink-background" className={link}>{"Rosa Hintergrund"}</Link>
          </li>
          <li>
            {"Pastellgelb oder Hellgelb beim "}<Link href="/backgrounds/yellow-background" className={link}>{"Gelben Hintergrund"}</Link>
          </li>
          <li>
            {"Lavendel oder Flieder beim "}<Link href="/backgrounds/purple-background" className={link}>{"Lila Hintergrund"}</Link>
          </li>
          <li>
            {"Babyblau oder Himmelblau beim "}<Link href="/backgrounds/blue-background" className={link}>{"Blauen Hintergrund"}</Link>
          </li>
        </ul>
      </Section>
    </div>
  )
}
