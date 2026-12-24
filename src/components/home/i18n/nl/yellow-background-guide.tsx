import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Yellow Background (nl), translated from the English YellowBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function YellowBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Gele achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm geel maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F"],
            ["Een tint geel kiezen", "Kies er een in het menu Tint, zoals Citroen, Goud of Lichtgeel"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden en kies een formaat"],
            ["Een webpagina een gele achtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Preview, download en CSS gebruiken de gekozen tint. Elke PNG is een egale gele achtergrond in één kleur, zonder watermerk of account."}</p>
      </Section>
      <Section wide id="images-heading" title={"Afbeeldingen met gele achtergrond in HD: 1080p, 4K en telefoonformaat"}>
        <p className={p}>{"Sla gele achtergronden op als verliesvrije PNG, met een scherpe, gelijkmatige kleur:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) en 2K (2560 × 1440) voor dia’s, thumbnails en video’s."}</li>
          <li>{"4K (3840 × 2160) voor tv’s en videobewerking."}</li>
          <li>{"Telefoon (1080 × 2400) voor een achtergrond op je vergrendel- of beginscherm."}</li>
          <li>{"Een eigen formaat tot 8192 × 8192 voor banners, posts of een achtergrond bij fotobewerking."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Lichtgele achtergrond: zachte, bleke tinten"}>
        <p className={p}>
          {"Voor een lichtgele achtergrond open je het menu Tint en kies je Lichtgeel (#FFFFE0), de bleekste, of Pastelgeel (#FDFD96), een zachte botertint. Beide zijn zacht genoeg voor donkere tekst erop."}</p>
      </Section>
      <Section wide id="design-heading" title={"Ontwerp met gele achtergrond: goud, fel en gemengd"}>
        <Table
          caption={"Geeltinten in het menu Tint"}
          head={["Tint", "Hex", "Uitstraling"]}
          rows={[
            ["Geel (standaard)", "#FACC15", "Warm en zonnig"],
            ["Puur geel", "#FFFF00", "Het felste geel dat een scherm toont"],
            ["Citroen", "#FFF700", "Fris en zuur"],
            ["Goud", "#FFD700", "Goudkleurig en vol"],
            ["Amber", "#FFBF00", "Dieper, tegen oranje aan"],
          ]}
        />
        <p className={p}>
          {"Wil je een gele achtergrond gemengd met wit of andere zachte kleuren? Kies de stijl Citroenmunt op de"}{' '}
          <Link href="/backgrounds/pastel-background" className={link}>{"Pastel achtergrond"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
