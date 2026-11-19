import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Neon Background (nl), translated from the English NeonBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function NeonBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Neonachtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm laten gloeien in neon", "Druk op Volledig scherm, tik twee keer op de preview of druk op F (Esc om te stoppen)"],
            ["De neonkleuren kiezen", "Kies een paar in het menu Stijl, zoals Blauw en paars of Limoen en magenta"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden: 1080p, 2K, 4K, Telefoon (1080 × 2400) of een eigen formaat"],
            ["Een webpagina een neonachtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Elke neonachtergrond bestaat uit twee gloeiende kleurwolken op een bijna zwarte basis, als neonbuizen die een donkere kamer verlichten. Preview, download en CSS volgen de gekozen stijl. Elke neonachtergrond is een gratis, verliesvrije PNG zonder watermerk. Zet tekst en iconen op de donkere delen, waar ze leesbaar blijven."}</p>
      </Section>
      <Section wide id="light-heading" title={"Neonachtergrond als licht voor kamers, streams en stories"}>
        <ul className={ul}>
          <li>{"Toon de neonachtergrond schermvullend op een tv of monitor in een donkere kamer, als neonlicht achter een bureau, stream of feest."}</li>
          <li>{"Voor een Instagram-story of telefoonwallpaper download je het formaat Telefoon (1080 × 2400); het is scherp op HD-schermen."}</li>
          <li>
            {"Liever een rond licht op je gezicht? De "}<Link href="/ring-light" className={link}>{"Ringlamp"}</Link> {"maakt van je scherm een gloeiende ring in wit, roze, blauw of paars."}</li>
        </ul>
      </Section>
      <Section wide id="colors-heading" title={"Kleuren van de neonachtergrond"}>
        <Table
          caption={"Neonstijlen in het menu Stijl"}
          head={["Stijl", "Gloeikleuren", "Sfeer"]}
          rows={[
            ["Cyaan en roze (standaard)", "Elektrisch cyaan, felroze", "Klassiek retrofuturistisch"],
            ["Blauw en paars", "Helderblauw, violet", "Koele stad bij nacht"],
            ["Limoen en magenta", "Zuurgroen, magenta", "Luid en speels"],
            ["Oranje en blauw", "Oranje, hemelsblauw", "Warme zonsondergangsgloed"],
            ["Rood en aqua", "Rood, aqua", "Gedurfd en dramatisch"],
          ]}
        />
        <p className={p}>
          {"Alle vijf de neonachtergronden delen dezelfde bijna zwarte basis. Voor één rustige kleur in plaats van een kleurrijke neonachtergrond probeer je de"}{' '}
          <Link href="/backgrounds/purple-background" className={link}>{"Paarse achtergrond"}</Link> {"of de"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Zwarte achtergrond"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
