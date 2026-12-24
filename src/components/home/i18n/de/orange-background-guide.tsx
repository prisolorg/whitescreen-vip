import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Orange Background (de), translated from the English OrangeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function OrangeBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Oranger Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm orange füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F"],
            ["Einen Orangeton wählen", "Wähle einen im Menü „Farbton“, etwa Mandarine oder Gebranntes Orange"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“ und wähle eine Größe"],
            ["Orange in einer Webseite oder App nutzen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Vorschau, Download und CSS übernehmen den gewählten Farbton. Jedes PNG mit orangem Hintergrund ist einfarbig, ohne Wasserzeichen und ohne Anmeldung."}</p>
      </Section>
      <Section wide id="images-heading" title={"Oranger Hintergrund als Bild: HD, 4K und Handy-Größen"}>
        <p className={p}>{"Speichere orange Hintergründe in jeder dieser Größen:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) und 2K (2560 × 1440) für Folien, Videos und die meisten Monitore."}</li>
          <li>{"4K (3840 × 2160) für Fernseher und Videoschnitt."}</li>
          <li>{"Smartphone (1080 × 2400) als Hintergrundbild für Sperr- oder Startbildschirm."}</li>
          <li>{"Eine eigene Größe bis 8192 × 8192 für Posts, Storys oder Banner."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Oranger Hintergrund in schönen Tönen: von Pfirsich bis Gebranntes Orange"}>
        <Table
          caption={"Orangetöne im Menü „Farbton“"}
          head={["Farbton", "Hex", "Wirkung"]}
          rows={[
            ["Orange (Standard)", "#FF7A00", "Hell und kräftig"],
            ["Mandarine", '#F28500', "Warm, leicht golden"],
            ["Koralle", "#FF7F50", "Weich und rosig"],
            ["Gebranntes Orange", "#CC5500", "Tief und erdig"],
            ["Pfirsich", "#FFE5B4", "Blass und ruhig"],
          ]}
        />
        <p className={p}>
          {"Du willst einen orangen Hintergrund, der in Rot und Gold übergeht? Wähle den Stil Feuer beim"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Verlaufshintergrund"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
