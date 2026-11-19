import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Blue Background (nl), translated from the English BlueBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlueBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Blauwe achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm blauw maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F"],
            ["Een tint blauw kiezen", "Kies er een in het menu Tint, zoals Marineblauw, Koningsblauw of Hemelsblauw"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden en kies een formaat"],
            ["Een webpagina een blauwe achtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Preview, download en CSS gebruiken de gekozen tint. Elke PNG is een egale blauwe achtergrond in één kleur, zonder watermerk of account."}</p>
      </Section>
      <Section wide id="images-heading" title={"Afbeeldingen met blauwe achtergrond: HD, 4K en telefoonformaat"}>
        <p className={p}>{"Sla een afbeelding met blauwe achtergrond op in een van deze formaten:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) en 2K (2560 × 1440) voor dia’s, video’s en de meeste monitoren."}</li>
          <li>{"4K (3840 × 2160) voor tv’s, videobewerking en prints in hoge resolutie."}</li>
          <li>{"Telefoon (1080 × 2400) voor een blauwe achtergrond op je vergrendel- of beginscherm."}</li>
          <li>{"Een eigen formaat tot 8192 × 8192 voor posts, banners of een achtergrond bij fotobewerking."}</li>
        </ul>
      </Section>
      <Section wide id="design-heading" title={"Ontwerpen met blauwe achtergrond: tinten en verlopen"}>
        <Table
          caption={"Blauwtinten in het menu Tint"}
          head={["Tint", "Hex", "Uitstraling"]}
          rows={[
            ["Blauw (standaard)", "#0066FF", "Helder en strak"],
            ["Puur blauw", "#0000FF", "Het meest verzadigde blauw dat een scherm toont"],
            ["Koningsblauw", '#4169E1', "Vol en warm"],
            ["Marineblauw", '#000080', "Donker en zakelijk"],
            ["Hemelsblauw", "#87CEEB", "Licht en rustgevend"],
          ]}
        />
        <p className={p}>
          {"Wil je blauwe achtergronden met meerdere kleuren? Kies de stijl Oceaan of Nacht op de"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Verloopachtergrond"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
