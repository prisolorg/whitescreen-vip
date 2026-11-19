import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * White Background (de), translated from the English WhiteBackgroundGuide: same sections, ids, tables and links.
 * Target keyword: weißer Hintergrund. Button and menu names match the de interface.
 */
export function WhiteBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Weißer Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <p className={p}>{"Diese Seite gibt dir einen schlichten weißen Hintergrund auf zwei Arten: live auf deinem Bildschirm oder als Bilddatei. Beides ist reines #FFFFFF ohne irgendetwas darüber."}</p>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[["Den Bildschirm weiß füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F"], ["Einen Weißton wählen", "Wähle einen im Menü „Farbton“, etwa Elfenbein oder Creme (Reinweiß ist voreingestellt)"], ["Das Vollbild verlassen", "Drücke Esc oder tippe auf das X in der Ecke"], ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle eine Größe"], ["Weiß in einer Webseite oder App nutzen", "Tippe auf „CSS kopieren“, um background: #FFFFFF; zu kopieren"]]}
        />
        <p className={p}>{"Keine Installation und keine Anmeldung. Setze ein Lesezeichen, dann ist ein weißer Hintergrund auf jedem Handy, Tablet, Laptop oder TV-Browser nur einen Tipp entfernt."}</p>
      </Section>

      <Section wide id="screen-heading" title={"Weißer Hintergrund oder weißer Bildschirm: Was brauchst du?"}>
        <p className={p}>{"Beide zeigen dasselbe reine Weiß. Der Unterschied liegt in den Funktionen:"}</p>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Diese Seite:"}</strong> {"eine Vollbildansicht plus PNG-Download und CSS-Code, für Bilder, Hintergrundbilder und Designs."}
          </li>
          <li>
            <strong className="text-foreground"><Link href="/" className={link}>{"Weißer Bildschirm"}</Link>:</strong> {"ein weißer Bildschirm mit Helligkeit, Farbwärme und „Bildschirm wach halten“, als Licht, zum Abpausen und für Bildschirmtests."}
          </li>
        </ul>
        <p className={p}>{"Du willst ein weißes Bild nur anzeigen, nicht speichern? Nimm den weißen Bildschirm, er hält dein Display wach."}</p>
      </Section>

      <Section wide id="pure-heading" title={"Komplett weißer Hintergrund: reines, helles #FFFFFF"}>
        <p className={p}>{"Ein komplett weißer Hintergrund füllt jedes Pixel von Rand zu Rand, ohne Browserleisten, sobald du ins Vollbild wechselst. Die Farbe ist reines Weiß, der hellste Wert, den ein Display zeigen kann:"}</p>
        <Table
          caption={"Farbcodes für reines Weiß"}
          head={["Format", "Wert"]}
          rows={[
            ['HEX', '#FFFFFF'],
            ['RGB', 'rgb(255, 255, 255)'],
            ['HSL', 'hsl(0, 0%, 100%)'],
          ]}
        />
        <p className={p}>{"So wirkt ein reinweißer Hintergrund am hellsten:"}</p>
        <ul className={ul}>
          <li>{"Stelle die Bildschirmhelligkeit auf das Maximum."}</li>
          <li>{"Schalte den Nachtmodus und Blaulichtfilter aus, sie färben Weiß gelblich."}</li>
          <li>{"Wechsle ins Vollbild, damit keine Menüs oder Tabs den weißen Hintergrund unterbrechen."}</li>
        </ul>
      </Section>

      <Section wide id="images-heading" title={"Weißer Hintergrund als Bild: HD, 4K und Handy-Größen"}>
        <p className={p}>{"Jeder Download ist ein verlustfreies PNG, das weiße Hintergrundbild hat also kein Kompressionsrauschen und keine grauen Ränder."}</p>
        <Table
          caption={"Bildgrößen"}
          head={["Größe", "Pixel", "Geeignet für"]}
          rows={[["1080p HD", "1920 × 1080", "Folien, Videos und die meisten Monitore"], ["2K", "2560 × 1440", "Laptops und Gaming-Monitore"], ["4K", "3840 × 2160", "4K-Fernseher, Monitore und Videoschnitt"], ["Smartphone", "1080 × 2400", "Ein weißes Hintergrundbild für Sperr- oder Startbildschirm"], ["Eigene Größe", "Bis 8192 × 8192", "Quadratische Posts, Storys oder jede exakte Größe"]]}
        />
      </Section>
    </div>
  )
}
