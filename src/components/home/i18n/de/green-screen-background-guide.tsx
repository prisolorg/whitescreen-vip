import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Screen Background (de), translated from the English GreenScreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenScreenBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Greenscreen-Hintergrund: anzeigen oder herunterladen"}>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Einen Bildschirm zum Greenscreen machen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F (Esc beendet)"],
            ["Das Grün wählen", "Wähle Digitalgrün (#00FF00) oder Chroma-Grün (#00B140) im Menü „Farbton“"],
            ["Ein grünes Bild für den Videoschnitt", "Tippe auf „PNG herunterladen“: 1080p, 2K, 4K, Smartphone (1080 × 2400) oder eine eigene Größe"],
            ["Eine grüne Webseite oder ein Overlay", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>
          {"Ein Greenscreen-Hintergrund, auch Green-Screen- oder Chroma-Key-Hintergrund genannt, ist ein gleichmäßiges Grün, das Videosoftware finden und ersetzen kann. Digitalgrün ist am hellsten und funktioniert am besten auf Bildschirmen und im Schnitt; Chroma-Grün ist das dunklere Grün von Studiostoff und -farbe. Der Download ist ein kostenloses, verlustfreies PNG im exakten Grün, ohne Wasserzeichen."}</p>
      </Section>
      <Section wide id="backgrounds-heading" title={"Greenscreen-Hintergründe für hinter dich"}>
        <p className={p}>
          {"Sobald der Greenscreen-Hintergrund ausgestanzt ist, brauchst du ein Bild, das an seiner Stelle erscheint. Jedes Bild in der"}{' '}
          <Link href="/backgrounds" className={link}>{"Hintergrund-Bibliothek"}</Link> {"lässt sich kostenlos als PNG laden und hinter dich legen:"}</p>
        <ul className={ul}>
          <li>
            {"Büro-Greenscreen-Hintergrund: der "}<Link href="/backgrounds/virtual-office" className={link}>{"Büro-Hintergrund für Zoom"}</Link>{", in Schiefer, warmem Holz oder Marineblau."}</li>
          <li>
            {"Coole Greenscreen-Hintergründe: das Leuchten vom "}<Link href="/backgrounds/neon-background" className={link}>{"Neon-Hintergrund"}</Link> {"oder ein bunter Verlauf."}</li>
          <li>{"Schlicht und sauber: jede Volltonfarbe, etwa Weiß, Beige oder Dunkelgrau."}</li>
        </ul>
        <p className={p}>
          {"Schalte in deiner Video- oder Streaming-App die Greenscreen- oder Chroma-Key-Funktion ein, wähle das Grün und dann das Bild."}{' '}
          <Link href="/glossary/chroma-key" className={link}>{"Chroma Key"}</Link> {"erklärt, wie das Freistellen funktioniert."}</p>
      </Section>
      <Section wide id="backdrop-heading" title={"Fernseher oder Monitor als Greenscreen-Hintergrund nutzen"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Stell einen Fernseher, Monitor oder ein Tablet hinter ein kleines Produkt oder hinter Kopf und Schultern."}</li>
          <li>{"Öffne diese Seite darauf und zeige den Greenscreen-Hintergrund im Vollbild in Digitalgrün."}</li>
          <li>{"Beleuchte das Motiv von vorn und halte es etwas vom Bildschirm entfernt, damit kein grünes Licht darauf fällt."}</li>
          <li>{"Vermeide grüne Kleidung oder Requisiten; nimm sonst den "}<Link href="/blue-screen" className={link}>{"Blauen Bildschirm"}</Link> {"."}</li>
        </ol>
        <p className={p}>
          {"Eine bildschirmgroße Greenscreen-Kulisse eignet sich für Nahaufnahmen, Produktfotos und den Webcam-Ausschnitt; für eine Ganzkörperaufnahme brauchst du weiterhin ein großes Tuch oder eine Wand."}</p>
      </Section>
    </div>
  )
}
