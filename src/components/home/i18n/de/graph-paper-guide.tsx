import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Graph Paper (de), translated from the English GraphPaperGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GraphPaperGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Karopapier: Raster im Vollbild zeigen oder herunterladen"}>
        <p className={p}>
          {"Kostenloses Karopapier, auch Rasterpapier oder kariertes Papier genannt: feine Linien um jedes kleine Kästchen und alle 5 Kästchen eine kräftige Linie, wie in einem Matheheft."}</p>
        <Table
          caption={"So nutzt du diese Seite"}
          head={["Du möchtest", "So geht’s"]}
          rows={[
            ["Den Bildschirm mit dem Raster füllen", "Tippe auf „Vollbild“, tippe doppelt auf die Vorschau oder drücke F"],
            ["Die Rasterfarbe ändern", "Wähle im Menü „Stil“ Blaues, Grünes, Graues, Rosa oder Dunkles Raster oder Gelber Block"],
            ["Speichern oder drucken", "Tippe auf „PNG herunterladen“ und wähle eine Größe"],
            ["Das Raster in einer Webseite nutzen", "Tippe auf „CSS kopieren“"],
          ]}
        />
        <p className={p}>{"Vorschau, Download und CSS übernehmen den gewählten Stil. Keine Anmeldung, kein Wasserzeichen."}</p>
      </Section>
      <Section wide id="print-heading" title={"Karopapier zum Ausdrucken: auf Letter oder A4 drucken"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Tippe auf „PNG herunterladen“ und gib eine eigene Größe ein: 2550 × 3300 für US Letter oder 2480 × 3508 für A4."}</li>
          <li>{"Öffne das Bild und drucke es mit „An Seite anpassen“."}</li>
          <li>{"Wähle Graues Raster für eine neutrale Seite oder Blaues Raster für den klassischen Heft-Look."}</li>
        </ol>
        <p className={p}>
          {"Es gibt keinen PDF-Download für das Karopapier. Für ein PDF wählst du im Druckdialog „Als PDF speichern“ statt eines Druckers."}</p>
      </Section>
      <Section wide id="online-heading" title={"Karopapier online: zeichnen, abpausen oder als Hintergrund nutzen"}>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Zeichnen und Abpausen:"}</strong> {"wechsle ins Vollbild, dreh die Helligkeit hoch und lege dünnes Papier auf ein Tablet, um am Raster entlang abzupausen, oder plane Pixel-Art und Lettering."}</li>
          <li>
            <strong className="text-foreground">{"Bilder und Hintergründe:"}</strong> {"speichere ein Karopapier-Bild in 1080p oder 4K für Folien und Videos oder in Smartphone-Größe als Hintergrundbild."}</li>
        </ul>
      </Section>
      <Section wide id="size-heading" title={"Kästchengröße beim Karopapier: Wie groß sind die Kästchen?"}>
        <p className={p}>
          {"Das Raster wächst mit dem Bild, daher liegen immer etwa 54 kleine Kästchen auf der kurzen Seite, mit einer kräftigen Linie alle 5. Auf Letter oder A4 gedruckt ist jedes kleine Kästchen etwa 4 mm groß, eine gute Größe für Mathe-Hausaufgaben."}</p>
        <p className={p}>
          {"Die Linien haben kein festes Maß. Für exaktes 5-mm- oder 1-cm-Karopapier nimm eine genau bemaßte Vorlage."}</p>
      </Section>
      <Section wide id="blank-heading" title={"Leeres Karopapier: ein Raster ohne Zahlen"}>
        <p className={p}>
          {"Das Raster hat keine Achsen, Zahlen oder Beschriftungen. Zeichne eigene Achsen für ein Linien- oder Balkendiagramm oder ein Koordinatensystem, oder lass es für Notizen leer. Für eine schlichte Seite ohne Linien nimm den"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Weißen Hintergrund"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
