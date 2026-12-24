import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Red Background (de), translated from the English RedBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function RedBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Roter Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm rot füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F"],
            ["Einen Rotton wählen", "Wähle einen im Menü „Farbton“, etwa Karmesinrot, Scharlachrot oder Burgunderrot"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle eine Größe"],
            ["Den Hintergrund einer Webseite rot machen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Vorschau, Download und CSS übernehmen den gewählten Farbton. Jedes PNG mit rotem Hintergrund ist einfarbig, ohne Wasserzeichen und ohne Anmeldung."}</p>
      </Section>
      <Section wide id="images-heading" title={"Roter Hintergrund als Bild: HD, 4K und Handy-Größen"}>
        <p className={p}>{"Speichere rote Hintergründe in jeder dieser Größen:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) und 2K (2560 × 1440) für Folien, Videos und die meisten Monitore."}</li>
          <li>{"4K (3840 × 2160) für Fernseher und Videoschnitt."}</li>
          <li>{"Smartphone (1080 × 2400) als Hintergrundbild für Sperr- oder Startbildschirm."}</li>
          <li>{"Eine eigene Größe bis 8192 × 8192 für Posts, Banner oder einen Fotohintergrund."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Roter Hintergrund in schönen Tönen: von Scharlachrot bis Burgunderrot"}>
        <Table
          caption={"Rottöne im Menü „Farbton“"}
          head={["Farbton", "Hex", "Wirkung"]}
          rows={[
            ["Rot (Standard)", "#DC2626", "Kräftig und klar"],
            ["Reines Rot", "#FF0000", "Das hellste Rot, das ein Bildschirm zeigt"],
            ["Scharlachrot", "#FF2400", "Leuchtend, leicht orange"],
            ["Karmesinrot", "#DC143C", "Satt, leicht rosa"],
            ["Burgunderrot", '#800020', "Dunkel und tief"],
          ]}
        />
        <p className={p}>
          {"Du willst einen roten Hintergrund, der in Orange und Gold übergeht? Wähle den Stil Feuer beim"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Verlaufshintergrund"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
