import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Red Background (nl), translated from the English RedBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function RedBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Rode achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm rood maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F"],
            ["Een tint rood kiezen", "Kies er een in het menu Tint, zoals Karmozijn, Scharlaken of Bordeauxrood"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden en kies een formaat"],
            ["Een webpagina een rode achtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Preview, download en CSS gebruiken de gekozen tint. Elke PNG met rode achtergrond is egaal, zonder watermerk of account."}</p>
      </Section>
      <Section wide id="images-heading" title={"Afbeeldingen met rode achtergrond: HD, 4K en telefoonformaat"}>
        <p className={p}>{"Sla rode achtergronden op in een van deze formaten:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) en 2K (2560 × 1440) voor dia’s, video’s en de meeste monitoren."}</li>
          <li>{"4K (3840 × 2160) voor tv’s en videobewerking."}</li>
          <li>{"Telefoon (1080 × 2400) voor een achtergrond op je vergrendel- of beginscherm."}</li>
          <li>{"Een eigen formaat tot 8192 × 8192 voor posts, banners of een fotoachtergrond."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Mooie rode achtergrond: tinten van scharlaken tot bordeauxrood"}>
        <Table
          caption={"Roodtinten in het menu Tint"}
          head={["Tint", "Hex", "Uitstraling"]}
          rows={[
            ["Rood (standaard)", "#DC2626", "Krachtig en strak"],
            ["Puur rood", "#FF0000", "Het felste rood dat een scherm toont"],
            ["Scharlaken", "#FF2400", "Fel, licht oranjeachtig"],
            ["Karmozijn", "#DC143C", "Vol, licht rozig"],
            ["Bordeauxrood", '#800020', "Donker en diep"],
          ]}
        />
        <p className={p}>
          {"Wil je een rode achtergrond die overloopt in oranje en goud? Kies de stijl Vuur op de"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Verloopachtergrond"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
