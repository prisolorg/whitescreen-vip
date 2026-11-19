import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Background (de), translated from the English GreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Grüner Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm grün füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F (Esc beendet)"],
            ["Einen Grünton wählen", "Wähle einen im Menü „Farbton“, etwa Smaragdgrün, Hellgrün oder Dunkelgrün"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle eine Größe"],
            ["Den Hintergrund einer Webseite grün machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Vorschau, Download und CSS übernehmen den gewählten Farbton. Jedes PNG ist ein schlichter grüner Hintergrund in einer einzigen Farbe, ohne Wasserzeichen und ohne Anmeldung. Das ist ein ruhiges, dekoratives Grün; zum Freistellen eines Videohintergrunds nimm stattdessen den"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Greenscreen-Hintergrund"}</Link> {"."}</p>
      </Section>
      <Section wide id="images-heading" title={"Grüner Hintergrund in HD: hochauflösendes PNG laden"}>
        <p className={p}>{"Lade ein HD-Bild mit grünem Hintergrund kostenlos in jeder dieser Größen:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) und 2K (2560 × 1440) für Folien, Videos und Bildbearbeitung."}</li>
          <li>{"4K (3840 × 2160), wenn du einen hochauflösenden grünen Hintergrund für Drucke oder Fernseher brauchst."}</li>
          <li>{"Smartphone (1080 × 2400) für ein grünes Hintergrundbild oder einen Story-Hintergrund."}</li>
          <li>{"Eine eigene Größe bis 8192 × 8192 für Banner, Planendrucke und Thumbnails."}</li>
        </ul>
        <p className={p}>{"Jede Datei ist ein verlustfreies PNG, das Grün bleibt also sauber und gleichmäßig, wenn du darauf bearbeitest."}</p>
      </Section>
      <Section wide id="design-heading" title={"Grüner Hintergrund im Design: coole und elegante Looks"}>
        <ul className={ul}>
          <li>{"Elegant: wähle Jägergrün oder Dunkelgrün und setze weiße oder goldene Schrift für Einladungen und Urkunden darauf."}</li>
          <li>{"Frisch und natürlich: wähle Smaragdgrün oder Grasgrün für Öko-, Gesundheits- und Gartenplakate."}</li>
          <li>
            {"Cooler grüner Hintergrund mit Übergang: wähle den Stil Wald beim"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Verlaufshintergrund"}</Link>{", der dunkles Petrol in sanftes Grün überblendet."}</li>
          <li>
            {"Grün gemischt mit anderen sanften Farben: Der Stil Mint-Mix beim"}{' '}
            <Link href="/backgrounds/pastel-background" className={link}>{"Pastell-Hintergrund"}</Link> {"mischt Mint, Lavendel und Pfirsich."}</li>
        </ul>
      </Section>
      <Section wide id="shades-heading" title={"Hellgrüner Hintergrund und weitere Töne für deinen grünen Hintergrund"}>
        <Table
          caption={"Grüntöne im Menü „Farbton“"}
          head={["Farbton", "Hex", "Wirkung"]}
          rows={[
            ["Grün (Standard)", '#16A34A', "Frisches Blattgrün"],
            ["Hellgrün", "#90EE90", "Weicher, hellgrüner Hintergrund"],
            ["Pistazie", '#93C572', "Gedecktes Pistaziengrün"],
            ["Limettengrün / Grasgrün", "#32CD32 / #4CBB17", "Hell und lebendig"],
            ["Smaragdgrün / Minzgrün", "#50C878 / #3EB489", "Kühles, leicht bläuliches Grün"],
            ["Waldgrün / Jägergrün / Dunkelgrün", '#228B22 / #355E3B / #006400', "Tief und ruhig"],
            ["Oliv", '#808000', "Erdiges Gelbgrün"],
          ]}
        />
        <p className={p}>
          {"Für einen hellgrünen Hintergrund wähle Hellgrün, für einen pistaziengrünen Hintergrund Pistazie. Nimm auf beiden dunkle Schrift. Für einen dunkleren Look wähle Dunkelgrün oder Jägergrün und nimm weiße Schrift."}</p>
      </Section>
      <Section wide id="white-heading" title={"Grüner Hintergrund mit Weiß: grün-weiße Looks"}>
        <p className={p}>
          {"Diese Seite erzeugt ein einziges Vollton-Grün. Für einen grün-weißen Hintergrund lade ein grünes PNG und füge in deinem Editor weiße Schrift, einen weißen Rahmen oder weiße Formen hinzu, oder tippe auf „CSS kopieren“ und setze auf deiner Webseite weiße Schrift. Für einen überwiegend weißen Look mit einem Hauch Grün wähle Hellgrün oder starte beim"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Weißen Hintergrund"}</Link> {"und füge Grün hinzu."}</p>
      </Section>
    </div>
  )
}
