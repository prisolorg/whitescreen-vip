import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Gold Background (nl), translated from the English GoldBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GoldBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Gouden achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm goud maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F (Esc om te stoppen)"],
            ["Een soort goud kiezen", "Kies er een in het menu Stijl, zoals Helder goud, Roségoud of Witgoud"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden en kies een formaat"],
            ["Een webpagina een gouden achtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Egaal goud lijkt op mosterd, daarom is elke gouden achtergrond hier een diagonaal verloop van schaduw naar een heldere glans en weer terug. Die wisseling van licht geeft het een metaalachtige look. Preview, download en CSS volgen de gekozen stijl, gratis en zonder watermerk."}</p>
      </Section>
      <Section wide id="golden-heading" title={"Gouden achtergrond of goudkleurige achtergrond?"}>
        <p className={p}>
          {"Het is hetzelfde: ‘gouden’ en ‘goudkleurig’ beschrijven allebei de warme, glanzende kleur van het metaal. Elke stijl op deze pagina werkt als gouden achtergrond voor uitnodigingen, oorkondes, feestdia’s en evenementschermen. Donkerbruine of zwarte tekst is erop het best leesbaar."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Gouden achtergrond in HD en 4K-PNG"}>
        <p className={p}>
          {"Elke gouden achtergrond downloadt in 1080p HD, 2K, 4K, Telefoon (1080 × 2400) of een eigen formaat tot 8192 × 8192. De PNG is verliesvrij, dus een gouden achtergrond blijft glad als je hem vergroot voor een banner of print."}</p>
      </Section>
      <Section wide id="styles-heading" title={"Stijlen gouden achtergrond: licht, donker en roségoud"}>
        <Table
          caption={"Goudstijlen in het menu Stijl"}
          head={["Stijl", "Uitstraling", "Ideaal voor"]}
          rows={[
            ["Klassiek goud (standaard)", "Diep goud met een bleke glans", "De meeste ontwerpen"],
            ["Helder goud", "Geel goud, het helderst", "Feest- en prijsuitreikingsschermen"],
            ["Champagnegoud", "Licht, zacht goud", "Bruiloften, stijlvolle kaarten"],
            ["Antiek goud", "Donker goud, bruine randen", "Vintage en formele looks"],
            ["Roségoud", "Goud met een roze zweem", "Beauty, mode, verjaardagen"],
            ["Witgoud", "Bleek, bijna zilver goud", "Strakke, moderne ontwerpen"],
          ]}
        />
      </Section>
      <Section wide id="design-heading" title={"Ideeën voor een stijlvol ontwerp met gouden achtergrond"}>
        <ul className={ul}>
          <li>{"Zet donkere tekst op Champagnegoud voor een stijlvolle uitnodiging of oorkonde."}</li>
          <li>{"Gebruik Antiek goud achter een wit logo; wit leest goed op de donkerdere hoeken."}</li>
          <li>
            {"Voor een egale, felle kleur in plaats van metaal probeer je de "}<Link href="/backgrounds/yellow-background" className={link}>{"Gele achtergrond"}</Link>{' '}
            {"of de zachtere "}<Link href="/backgrounds/beige-background" className={link}>{"Beige achtergrond"}</Link>{"."}</li>
        </ul>
      </Section>
    </div>
  )
}
