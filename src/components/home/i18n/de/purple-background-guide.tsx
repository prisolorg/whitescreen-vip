import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Purple Background (de), translated from the English PurpleBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PurpleBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Lila Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm lila füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F (Esc beendet)"],
            ["Einen Lilaton wählen", "Wähle einen im Menü „Farbton“, etwa Violett, Königslila oder Lavendel"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle eine Größe"],
            ["Den Hintergrund einer Webseite lila machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Vorschau, Download und CSS folgen dem gewählten Farbton. Jedes PNG ist ein schlichter lila Hintergrund in einer einzigen Farbe, ohne Wasserzeichen und ohne Anmeldung. Weiße Schrift ist auf den dunkleren Tönen gut lesbar; auf Flieder, Mauve oder Lavendel nimm dunkle Schrift."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Lila Hintergrund in Violett, Hell- und Dunkellila"}>
        <Table
          caption={"Lilatöne im Menü „Farbton“"}
          head={["Farbton", "Hex", "Wirkung"]}
          rows={[
            ["Lila (Standard)", "#7C3AED", "Satt und hell"],
            ["Violett", "#8F00FF", "Leuchtend, das hellste Lila"],
            ["Königslila", '#7851A9', "Gedeckt und klassisch"],
            ["Indigo", '#4B0082', "Sehr dunkel, fast blau"],
            ["Pflaume / Aubergine", '#8E4585 / #614051', "Dunkel und warm"],
            ["Flieder / Mauve / Lavendel", "#C8A2C8 / #E0B0FF / #E6E6FA", "Hell und weich"],
          ]}
        />
        <p className={p}>
          {"Du willst einen violetten Hintergrund? Wähle Violett. Für einen dunkellila Hintergrund wähle Indigo oder Aubergine, für einen hellen Lavendel."}</p>
      </Section>
      <Section wide id="design-heading" title={"Lila Hintergrund im Design: coole Ideen"}>
        <ul className={ul}>
          <li>{"Für einen coolen lila Hintergrund in einer Farbe wähle Indigo oder Violett und setze hellen Text oder Formen darauf."}</li>
          <li>
            {"Für Lila, das in Rosa übergeht, wähle den Stil Lila Dunst beim"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Verlaufshintergrund"}</Link>{"."}</li>
          <li>
            {"Für leuchtende Linien auf Schwarz wähle Blau & Lila beim"}{' '}
            <Link href="/backgrounds/neon-background" className={link}>{"Neon-Hintergrund"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Lila Hintergrund als HD-Bild, kostenlos"}>
        <p className={p}>
          {"Jeder lila Hintergrund lässt sich kostenlos als verlustfreies PNG laden: 1080p HD, 2K, 4K, Smartphone (1080 × 2400) für Hintergrundbilder und Storys oder eine eigene Größe bis 8192 × 8192 für Thumbnails und Banner. Du brauchst lila Licht statt eines Bildes? Nutze den"}{' '}
          <Link href="/purple-screen" className={link}>{"Violetten Bildschirm"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
