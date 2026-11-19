import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Purple Background (nl), translated from the English PurpleBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PurpleBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Paarse achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm paars maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F (Esc om te stoppen)"],
            ["Een tint paars kiezen", "Kies er een in het menu Tint, zoals Violet, Koningspaars of Lavendel"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden en kies een formaat"],
            ["Een webpagina een paarse achtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Preview, download en CSS volgen de gekozen tint. Elke PNG is een egale paarse achtergrond in één kleur, zonder watermerk of account. Witte tekst leest goed op de donkere tinten; gebruik donkere tekst op Lila, Mauve of Lavendel."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Tinten paarse achtergrond: fel, licht en donker"}>
        <Table
          caption={"Paarstinten in het menu Tint"}
          head={["Tint", "Hex", "Uitstraling"]}
          rows={[
            ["Paars (standaard)", "#7C3AED", "Vol en helder"],
            ["Violet", "#8F00FF", "Stralend, het felste paars"],
            ["Koningspaars", '#7851A9', "Ingetogen en klassiek"],
            ["Indigo", '#4B0082', "Heel donker, tegen blauw aan"],
            ["Pruim / Aubergine", '#8E4585 / #614051', "Donker en warm"],
            ["Lila / Mauve / Lavendel", "#C8A2C8 / #E0B0FF / #E6E6FA", "Licht en zacht"],
          ]}
        />
        <p className={p}>
          {"Wil je een felpaarse achtergrond? Kies Violet. Voor een donkerpaarse achtergrond kies je Indigo of Aubergine; voor een lichte, Lavendel."}</p>
      </Section>
      <Section wide id="design-heading" title={"Stijlvolle ontwerpen met paarse achtergrond"}>
        <ul className={ul}>
          <li>{"Voor een stijlvolle paarse achtergrond in één kleur kies je Indigo of Violet en zet je er lichte tekst of vormen op."}</li>
          <li>
            {"Voor paars dat overloopt in roze kies je de stijl Paarse nevel op de"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Verloopachtergrond"}</Link>{"."}</li>
          <li>
            {"Voor gloeiende lijnen op zwart kies je Blauw en paars op de"}{' '}
            <Link href="/backgrounds/neon-background" className={link}>{"Neonachtergrond"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Afbeeldingen met paarse achtergrond in HD, gratis"}>
        <p className={p}>
          {"Elke paarse achtergrond downloadt gratis als verliesvrije PNG: 1080p HD, 2K, 4K, Telefoon (1080 × 2400) voor wallpapers en stories, of een eigen formaat tot 8192 × 8192 voor thumbnails en banners. Heb je paars licht nodig in plaats van een afbeelding? Gebruik"}{' '}
          <Link href="/purple-screen" className={link}>{"Paars Scherm"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
