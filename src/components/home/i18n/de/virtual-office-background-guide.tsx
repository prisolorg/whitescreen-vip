import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Office Background for Zoom (de), translated from the English VirtualOfficeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function VirtualOfficeBackgroundGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Büro-Hintergrund für Zoom: herunterladen und hinzufügen"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Wähle eine Farbe im Menü „Stil“, etwa Schiefer, Warmes Holz oder Marine-Studio."}</li>
          <li>{"Tippe auf „PNG herunterladen“ und wähle 1080p. Das passt zum 16:9-Format eines Webcam-Bildes."}</li>
          <li>{"Öffne in deiner Video-App die Hintergrund-Einstellungen, füge ein Bild hinzu und wähle das PNG."}</li>
        </ol>
        <p className={p}>
          {"Dieser Zoom-Büro-Hintergrund ist eine klare Studio-Kulisse, kein Foto eines Raums: ein weicher Lichtkegel hinter deinem Kopf, der zu dunkleren Rändern ausläuft. Ohne Regale, Pflanzen oder Fenster muss der virtuelle Hintergrund nichts um Haare und Schultern herum ausschneiden, daher wirkt er in jedem Call ordentlich."}</p>
      </Section>
      <Section wide id="virtual-heading" title={"Virtueller Büro-Hintergrund für Zoom, Teams und Meet"}>
        <p className={p}>
          {"Dasselbe PNG funktioniert als virtueller Büro-Hintergrund in jeder App, in die du ein eigenes Bild hochladen kannst, auch in Teams und Google Meet. Für die saubersten Kanten setz dich vor eine schlichte Wand mit Licht im Gesicht; ein"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Greenscreen-Hintergrund"}</Link> {"hinter dir liefert den schärfsten Ausschnitt."}</p>
      </Section>
      <Section wide id="professional-heading" title={"Professioneller Büro-Hintergrund für Zoom-Meetings"}>
        <Table
          caption={"Stile im Menü „Stil“"}
          head={["Stil", "Wirkung", "Geeignet für"]}
          rows={[
            ["Schiefer (Standard)", "Anthrazitgrau, weiche Mitte", "Formelle Meetings, Vorstellungsgespräche"],
            ["Hellgrau", "Helles Grau", "Helle, freundliche Calls"],
            ["Warmes Holz", "Warmes Braun, wie ein holzvertäfelter Raum", "Kundengespräche, gemütlicher Büro-Look"],
            ["Marine-Studio", "Tiefes Blau", "Firmen- und Finanzmeetings"],
            ["Waldgrün", "Gedecktes Grün", "Ruhige Team-Calls"],
            ["Pflaume", "Gedecktes Lila", "Kreative Arbeit"],
          ]}
        />
        <ul className={ul}>
          <li>{"Für ein Vorstellungsgespräch oder einen formellen Hintergrund wirken Schiefer oder Marine-Studio am seriösesten."}</li>
          <li>{"Trag eine Farbe, die sich vom Hintergrund abhebt, damit die Kante um dich herum scharf bleibt."}</li>
        </ul>
      </Section>
      <Section wide id="home-heading" title={"Homeoffice-Hintergrund für Zoom"}>
        <p className={p}>
          {"Arbeitest du von zu Hause? Dieser Büro-Hintergrund für Zoom versteckt Wäsche, Küche und Flur hinter dir. Licht macht den größten Unterschied, wie echt er wirkt: Stell eine Lampe oder ein Fenster vor dich oder nutze die"}{' '}
          <Link href="/zoom-lighting" className={link}>{"Beleuchtung für Videoanrufe"}</Link> {"auf einem zweiten Bildschirm, um dein Gesicht aufzuhellen."}</p>
      </Section>
      <Section wide id="free-heading" title={"Kostenloser HD-Büro-Hintergrund für Zoom"}>
        <p className={p}>
          {"Jeder Stil lässt sich kostenlos als verlustfreies PNG laden, ohne Anmeldung und ohne Wasserzeichen: 1080p HD, 2K, 4K oder eine eigene Größe bis 8192 × 8192. Tippe auf „CSS kopieren“, um dieselbe Büro-Kulisse auf einer Webseite zu nutzen."}</p>
      </Section>
    </div>
  )
}
