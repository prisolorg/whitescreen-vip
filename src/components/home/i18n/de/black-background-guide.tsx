import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Black Background (de), translated from the English BlackBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlackBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Schwarzer Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm schwarz füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F"],
            ["Einen Schwarzton wählen", "Wähle einen im Menü „Farbton“ (Reines Schwarz ist voreingestellt)"],
            ["Das Vollbild verlassen", "Drücke Esc oder tippe auf das X in der Ecke"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle 1080p, 2K, 4K, Smartphone oder eine eigene Größe"],
            ["Schwarz in einer Webseite oder App nutzen", "Tippe auf „CSS kopieren“, um background: #000000; zu kopieren"],
          ]}
        />
        <p className={p}>
          {"Jeder Download ist ein verlustfreies PNG in reinem Schwarz, ohne Rauschen und ohne Wasserzeichen. Soll ein schwarzer Bildschirm stundenlang an bleiben, nutze den "}<Link href="/black-screen" className={link}>{"Schwarzen Bildschirm"}</Link>{", der verhindern kann, dass dein Display in den Ruhezustand geht."}</p>
        <p className={p}>{"Keine Installation und keine Anmeldung. Setze ein Lesezeichen, dann ist ein schwarzer Hintergrund auf jedem Gerät nur einen Tipp entfernt."}</p>
      </Section>
      <Section wide id="pure-heading" title={"Komplett schwarzer Hintergrund: reines #000000 von Rand zu Rand"}>
        <p className={p}>
          {"Die Farbe ist reines Schwarz, der dunkelste Wert, den ein Display zeigen kann. Im Vollbild deckt ein reinschwarzer Hintergrund jedes Pixel ab, ohne Leisten oder Tabs."}</p>
        <Table
          caption={"Farbcodes für reines Schwarz"}
          head={["Format", "Wert"]}
          rows={[
            ["HEX", '#000000'],
            ["RGB", "rgb(0, 0, 0)"],
            ["HSL", "hsl(0, 0%, 0%)"],
          ]}
        />
        <p className={p}>{"Wie dunkel ein komplett schwarzer Hintergrund wirkt, hängt von deinem Bildschirm ab:"}</p>
        <ul className={ul}>
          <li><strong className="text-foreground">{"OLED und AMOLED:"}</strong> {"völlig schwarz, weil sich die Pixel abschalten."}</li>
          <li><strong className="text-foreground">{"LCD:"}</strong> {"im dunklen Raum ein sehr dunkles Grau, weil die Hintergrundbeleuchtung an bleibt."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Weicher schwarzer Hintergrund: ein sanfteres Fast-Schwarz"}>
        <p className={p}>
          {"Du willst einen schwarzen Hintergrund, der die Augen schont? Öffne das Menü „Farbton“ und wähle ein Fast-Schwarz wie Nachtschwarz (#1B1B1B) oder Anthrazit (#36454F). Vorschau, Download und CSS übernehmen den gewählten Farbton. Weitere weiche, dunkle Töne findest du beim"}{' '}
          <Link href="/backgrounds/dark-background" className={link}>{"Dunklen Hintergrund"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
