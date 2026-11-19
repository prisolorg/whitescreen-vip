import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Beige Background (nl), translated from the English BeigeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BeigeBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Beige achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm beige maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F (Esc om te stoppen)"],
            ["Een tint beige kiezen", "Kies er een in het menu Tint, zoals Crème, Champagne of Lichtbruin"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden: 1080p, 2K, 4K, Telefoon (1080 × 2400) of een eigen formaat"],
            ["Een webpagina een beige achtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Preview, download en CSS volgen de gekozen tint. Elke beige achtergrond is één effen kleur, opgeslagen als gratis, verliesvrije PNG zonder watermerk. De warme, papierachtige tint oogt zachter dan puur wit, dus een beige achtergrond is een rustige basis voor lezen, wallpapers en ontwerpen."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Kleuren beige achtergrond: licht, crème en lichtbruin"}>
        <Table
          caption={"Beigetinten in het menu Tint"}
          head={["Tint", "Hex", "Uitstraling"]}
          rows={[
            ["Beige (standaard)", "#EADBC8", "Warm zand, als papier"],
            ["Klassiek beige", "#F5F5DC", "Heel licht, licht groenig"],
            ["Champagne / Amandel", "#F7E7CE / #EFDECD", "Lichtbeige, zacht en warm"],
            ["Crème", "#FFFDD0", "Bleek en boterachtig"],
            ["Lichtbruin", '#D2B48C', "Dieper, lichtbruin"],
            ["Kaki / Zand", '#C3B091 / #C2B280', "Aards en gedempt"],
          ]}
        />
        <p className={p}>
          {"Elke beigekleurige achtergrond hier is één effen tint. Voor een lichtbeige achtergrond kies je Champagne of Crème. Voor een esthetische beige achtergrond passen Amandel en Lichtbruin bij donkerbruine tekst en eenvoudige lijntekeningen; voor een zachte kleurmix zie je de"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Esthetische achtergrond"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Toepassingen van een effen beige achtergrond"}>
        <ul className={ul}>
          <li>{"Lezen en schrijven: een effen beige achtergrond achter een document kan zachter aanvoelen dan fel wit."}</li>
          <li>{"Tekst erop: zwart, antraciet en donkerbruin lezen goed; witte tekst is moeilijk te zien."}</li>
          <li>{"Ontwerpbasis: effen beige past bij uitnodigingen, menu’s, quotes en minimalistische wallpapers."}</li>
        </ul>
        <p className={p}>
          {"Een frissere neutrale kleur nodig? Gebruik de "}<Link href="/backgrounds/white-background" className={link}>{"Witte achtergrond"}</Link>{", of het"}{' '}
          <Link href="/" className={link}>{"Wit scherm"}</Link> {"voor fel wit licht."}</p>
      </Section>
    </div>
  )
}
