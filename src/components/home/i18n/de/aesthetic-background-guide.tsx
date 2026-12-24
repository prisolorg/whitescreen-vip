import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Aesthetic Background (de), translated from the English AestheticBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function AestheticBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Ästhetischer Hintergrund: im Vollbild zeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm damit füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F (Esc beendet)"],
            ["Eine Farbstimmung wählen", "Wähle eine im Menü „Stil“, etwa Lavendeldunst oder Salbeiruhe"],
            ["Als Bilddatei speichern", "Tippe auf „PNG herunterladen“: 1080p, 2K, 4K, Smartphone (1080 × 2400) oder eine eigene Größe"],
            ["Auf einer Webseite nutzen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Ein ästhetischer Hintergrund ist ein weiches, ruhiges Bild mit sanften Farben und ohne unruhige Details, damit alles darauf hervorsticht. Jeder hier ist ein glatter diagonaler Übergang aus drei hellen Farben. Vorschau, Download und CSS folgen dem gewählten Stil, und jeder ästhetische Hintergrund ist ein kostenloses, verlustfreies PNG ohne Wasserzeichen."}</p>
      </Section>
      <Section wide id="design-heading" title={"Ästhetischer Hintergrund: Design-Ideen"}>
        <Table
          caption={"Stile im Menü „Stil“"}
          head={["Stil", "Farben", "Ideal für"]}
          rows={[
            ["Pfirsichtraum (Standard)", "Pfirsich, Rosé, Immergrünblau", "Handy-Hintergrundbilder, Storys"],
            ["Lavendeldunst", "Lavendel, Flieder, Himmelblau", "Verträumte, ruhige Designs"],
            ["Zuckerwatte", "Rosa, Altrosa, Babyblau", "Süße, verspielte Posts"],
            ["Abendrot", "Pfirsich, blasse Orchidee, Rosa", "Warme, romantische Looks"],
            ["Salbeiruhe", "Salbei, sanftes Grün, Mint", "Minimalistische, natürliche Designs"],
            ["Vintage-Rosé", "Altrosé, Altrosa, Taupe", "Gedeckte Retro-Moodboards"],
          ]}
        />
        <ul className={ul}>
          <li>{"Nimm dunkelgraue, marineblaue oder tief pflaumenfarbene Schrift auf einem ästhetischen Hintergrund. Weiße Schrift ist auf diesen hellen Farben schwer lesbar."}</li>
          <li>{"Lass Freiraum um deine Worte; gerade der schlichte Übergang macht ein ästhetisches Hintergrund-Design schön."}</li>
          <li>
            {"Für blassere Farben probiere den "}<Link href="/backgrounds/pastel-background" className={link}>{"Pastell-Hintergrund"}</Link>{"; für kräftigere den "}<Link href="/backgrounds/gradient-background" className={link}>{"Verlaufshintergrund"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="uses-heading" title={"Ästhetischer Hintergrund für Handy, Website oder Aufsatz"}>
        <p className={p}>
          {"Für einen Handybildschirm im Hochformat lade den ästhetischen Hintergrund in Smartphone-Größe. Für eine Website gibt dir „CSS kopieren“ den Verlauf als Code. Für ein Deckblatt oder eine Folie lade 1080p oder 4K und lege das PNG hinter deinen Text."}</p>
      </Section>
    </div>
  )
}
