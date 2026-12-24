import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Gold Background (de), translated from the English GoldBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GoldBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Goldener Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm golden füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F (Esc beendet)"],
            ["Eine Goldart wählen", "Wähle eine im Menü „Stil“, etwa Helles Gold, Roségold oder Weißgold"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle eine Größe"],
            ["Den Hintergrund einer Webseite golden machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Ein flacher goldener Hintergrund sieht aus wie Senf, deshalb ist jeder goldene Hintergrund hier ein diagonaler Verlauf vom Schatten zu hellem Glanz und zurück. Dieser Lichtwechsel lässt ihn wie Metall wirken. Vorschau, Download und CSS folgen dem gewählten Stil, kostenlos und ohne Wasserzeichen."}</p>
      </Section>
      <Section wide id="golden-heading" title={"Goldener Hintergrund oder Gold-Hintergrund?"}>
        <p className={p}>
          {"Das ist dasselbe: „golden“ und „Gold“ meinen beide die warme, glänzende Farbe des Metalls. Jeder Stil auf dieser Seite funktioniert als goldener Hintergrund für Einladungen, Urkunden, Festfolien und Partybildschirme. Dunkelbraune oder schwarze Schrift ist darauf am besten lesbar."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Goldener Hintergrund in HD und als 4K-PNG"}>
        <p className={p}>
          {"Jeder goldene Hintergrund lässt sich in 1080p HD, 2K, 4K, Smartphone (1080 × 2400) oder einer eigenen Größe bis 8192 × 8192 laden. Das PNG ist verlustfrei, ein goldener Hintergrund bleibt also glatt, wenn du ihn für ein Banner oder einen Druck vergrößerst."}</p>
      </Section>
      <Section wide id="styles-heading" title={"Goldener Hintergrund in Hell-, Dunkel- und Roségold"}>
        <Table
          caption={"Goldstile im Menü „Stil“"}
          head={["Stil", "Wirkung", "Geeignet für"]}
          rows={[
            ["Klassisches Gold (Standard)", "Tiefes Gold mit hellem Glanz", "Die meisten Designs"],
            ["Helles Gold", "Gelbgold, am stärksten glänzend", "Party- und Preisbildschirme"],
            ["Champagnergold", "Hell golden und weich", "Hochzeiten, elegante Karten"],
            ["Antikgold", "Dunkles Gold, braune Ränder", "Vintage und formelle Looks"],
            ["Roségold", "Gold mit rosa Schimmer", "Beauty, Mode, Geburtstage"],
            ["Weißgold", "Blasses Gold, fast Silber", "Klare, moderne Designs"],
          ]}
        />
      </Section>
      <Section wide id="design-heading" title={"Goldener Hintergrund: elegante Design-Ideen"}>
        <ul className={ul}>
          <li>{"Setze dunkle Schrift auf Champagnergold für eine elegante Einladung oder Urkunde."}</li>
          <li>{"Nimm Antikgold hinter einem weißen Logo; Weiß ist auf den dunkleren Ecken gut lesbar."}</li>
          <li>
            {"Für flache, helle Farbe statt Metall probiere den "}<Link href="/backgrounds/yellow-background" className={link}>{"Gelben Hintergrund"}</Link>{' '}
            {"oder den sanfteren "}<Link href="/backgrounds/beige-background" className={link}>{"Beigen Hintergrund"}</Link>{"."}</li>
        </ul>
      </Section>
    </div>
  )
}
