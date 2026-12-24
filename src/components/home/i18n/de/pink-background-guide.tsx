import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pink Background (de), translated from the English PinkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PinkBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Rosa Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm rosa füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F"],
            ["Einen Rosaton wählen", "Wähle einen im Menü „Farbton“, etwa Pink, Babyrosa oder Pastellrosa"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle eine Größe"],
            ["Den Hintergrund einer Webseite rosa machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Vorschau, Download und CSS übernehmen den gewählten Farbton. Jedes PNG ist ein schlichter rosa Hintergrund in einer einzigen Farbe, ohne Wasserzeichen und ohne Anmeldung."}</p>
      </Section>
      <Section wide id="wallpaper-heading" title={"Rosa Hintergrund als Hintergrundbild für Handy und PC"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Wähle deinen Farbton im Menü „Farbton“."}</li>
          <li>{"Tippe auf „PNG herunterladen“ und wähle Smartphone (1080 × 2400) oder für einen Computer 1080p oder 4K."}</li>
          <li>{"Lege es in den Anzeige- oder Hintergrundbild-Einstellungen deines Geräts als rosa Hintergrundbild fest."}</li>
        </ol>
      </Section>
      <Section wide id="shades-heading" title={"Rosa Hintergrund in Pink, Babyrosa und Hellrosa"}>
        <Table
          caption={"Rosatöne im Menü „Farbton“"}
          head={["Farbton", "Hex", "Wirkung"]}
          rows={[
            ["Rosa (Standard)", '#F472B6', "Hell und freundlich"],
            ["Pink", "#FF69B4", "Kräftig und verspielt"],
            ["Tiefrosa", "#FF1493", "Leuchtend, fast Magenta"],
            ["Babyrosa", '#F4C2C2', "Weich und sanft"],
            ["Pastellrosa", "#FFD1DC", "Blass und ruhig"],
          ]}
        />
        <p className={p}>
          {"Für eine noch blassere Seite hat der "}<Link href="/backgrounds/light-pink-background" className={link}>{"hellrosa Hintergrund"}</Link>{' '}
          {"eigene sanfte Farbtöne."}</p>
      </Section>
      <Section wide id="aesthetic-heading" title={"Ästhetischer rosa Hintergrund: süß und sanft"}>
        <ul className={ul}>
          <li>{"Für einen süßen, ästhetischen rosa Hintergrund in einer Farbe wähle Babyrosa, Pastellrosa oder Altrosa."}</li>
          <li>
            {"Für Rosa, das in Pfirsich oder Lavendel übergeht, wähle den Stil Zuckerwatte oder Pfirsichtraum beim"}{' '}
            <Link href="/backgrounds/aesthetic-background" className={link}>{"Ästhetischen Hintergrund"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Rosa Hintergrund als HD-Bild und Design"}>
        <p className={p}>
          {"Alle rosa Hintergründe lassen sich als verlustfreie PNGs laden, scharf in jeder Größe: 1080p HD, 2K, 4K, Smartphone oder eine eigene Größe bis 8192 × 8192 für Storys, Banner und Folien. Füge in jeder Design-App eigenen Text oder Formen hinzu."}</p>
      </Section>
    </div>
  )
}
