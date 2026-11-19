import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Dark Background (nl), translated from the English DarkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function DarkBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Donkere achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm vullen met een donkere kleur", "Druk op Volledig scherm, tik twee keer op de preview of druk op F (Esc om te stoppen)"],
            ["Kiezen hoe donker", "Kies een tint in het menu Tint, zoals Antraciet, Staalgrijs of Git"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden en kies een formaat"],
            ["Een webpagina een donkere achtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Elke donkere achtergrond is één effen, eenvoudige kleur. Preview, download en CSS volgen de gekozen tint, en elke donkere achtergrond is een gratis PNG zonder watermerk. Hij dimt een tweede scherm ’s nachts, houdt je bureaublad rustig en laat lichte tekst en foto’s opvallen."}</p>
      </Section>
      <Section wide id="design-heading" title={"Stijlvolle ontwerpen met donkere achtergrond"}>
        <ul className={ul}>
          <li>{"Voor een ontwerp met zwarte achtergrond begin je met een effen donkere tint en voeg je één helder element toe: witte of gouden tekst, een logo of een dunne kleurlijn."}</li>
          <li>{"Antraciet en Staalgrijs hebben een vleugje blauw, dat modern oogt naast cyaan, petrol of wit."}</li>
          <li>
            {"Voor gloed op een donkere basis laat de "}<Link href="/backgrounds/neon-background" className={link}>{"Neonachtergrond"}</Link> {"zwart oplichten in cyaan, roze, paars of limoen."}</li>
        </ul>
      </Section>
      <Section wide id="black-heading" title={"Donkere achtergrond of zwarte achtergrond?"}>
        <p className={p}>
          {"Een donkere achtergrond is hier een heel donker grijs, van #121212 tot #36454F, geen puur zwart. Grijs houdt schaduwen, randen en donkere foto’s zichtbaar, en witte tekst verblindt minder. Voor echt zwart #000000, waarbij OLED-pixels helemaal uitgaan, gebruik je de"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Zwarte achtergrond"}</Link>{"."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Donkere achtergrond in HD en 4K-PNG"}>
        <p className={p}>
          {"PNG downloaden biedt 1080p HD, 2K, 4K, Telefoon (1080 × 2400) of een eigen formaat tot 8192 × 8192. Het bestand is verliesvrij, dus een PNG met donkere achtergrond blijft strak, zonder de vlekkerige blokken die gecomprimeerde donkere afbeeldingen vaak tonen."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Kleuren donkere achtergrond en grijstinten voor donker thema"}>
        <Table
          caption={"Donkere tinten in het menu Tint"}
          head={["Tint", "Hex", "Uitstraling"]}
          rows={[
            ["Donkere-modusgrijs (standaard)", '#121212', "Het grijs van het donkere thema dat veel apps gebruiken"],
            ["Nachtzwart / Rozijnzwart", '#1B1B1B / #242124', "Bijna zwart, zacht"],
            ["Git / Onyx", '#343434 / #353839', "Diep neutraal grijs"],
            ["Staalgrijs / Antraciet", '#2A3439 / #36454F', "Donkergrijs met een koele blauwe zweem"],
            ["Donker leigrijs", '#2F4F4F', "Donker groengrijs"],
          ]}
        />
      </Section>
      <Section wide id="uses-heading" title={"Donkere achtergrond voor fotobewerking, stories en thumbnails"}>
        <ul className={ul}>
          <li>{"Fotobewerking: een donkere achtergrond achter een vrijstaand product of portret maakt kleuren en randen makkelijk te beoordelen."}</li>
          <li>{"Instagram-story of telefoonwallpaper: download het formaat Telefoon (1080 × 2400)."}</li>
          <li>{"Thumbnails, banners en dia’s: download in 1080p of 4K en zet er lichte, vette tekst op."}</li>
        </ul>
      </Section>
    </div>
  )
}
