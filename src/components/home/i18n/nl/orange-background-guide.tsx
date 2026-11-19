import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Orange Background (nl), translated from the English OrangeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function OrangeBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Oranje achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm oranje maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F"],
            ["Een tint oranje kiezen", "Kies er een in het menu Tint, zoals Mandarijn of Gebrand oranje"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden en kies een formaat"],
            ["Oranje gebruiken in een webpagina of app", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Preview, download en CSS gebruiken de gekozen tint. Elke PNG met oranje achtergrond is egaal, zonder watermerk of account."}</p>
      </Section>
      <Section wide id="images-heading" title={"Afbeeldingen met oranje achtergrond: HD, 4K en telefoonformaat"}>
        <p className={p}>{"Sla oranje achtergronden op in een van deze formaten:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) en 2K (2560 × 1440) voor dia’s, video’s en de meeste monitoren."}</li>
          <li>{"4K (3840 × 2160) voor tv’s en videobewerking."}</li>
          <li>{"Telefoon (1080 × 2400) voor een achtergrond op je vergrendel- of beginscherm."}</li>
          <li>{"Een eigen formaat tot 8192 × 8192 voor posts, stories of banners."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Mooie oranje achtergrond: tinten van perzik tot gebrand oranje"}>
        <Table
          caption={"Oranjetinten in het menu Tint"}
          head={["Tint", "Hex", "Uitstraling"]}
          rows={[
            ["Oranje (standaard)", "#FF7A00", "Fel en krachtig"],
            ["Mandarijn", '#F28500', "Warm, licht goudkleurig"],
            ["Koraal", "#FF7F50", "Zacht en rozig"],
            ["Gebrand oranje", "#CC5500", "Diep en aards"],
            ["Perzik", "#FFE5B4", "Bleek en rustgevend"],
          ]}
        />
        <p className={p}>
          {"Wil je een oranje achtergrond die overloopt in rood en goud? Kies de stijl Vuur op de"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Verloopachtergrond"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
