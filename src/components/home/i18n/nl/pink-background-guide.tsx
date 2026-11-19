import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pink Background (nl), translated from the English PinkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PinkBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Roze achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm roze maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F"],
            ["Een tint roze kiezen", "Kies er een in het menu Tint, zoals Felroze, Babyroze of Pastelroze"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden en kies een formaat"],
            ["Een webpagina een roze achtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Preview, download en CSS gebruiken de gekozen tint. Elke PNG is een egale roze achtergrond in één kleur, zonder watermerk of account."}</p>
      </Section>
      <Section wide id="wallpaper-heading" title={"Roze achtergrond als wallpaper voor telefoon en computer"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Kies je tint in het menu Tint."}</li>
          <li>{"Druk op PNG downloaden en kies Telefoon (1080 × 2400), of 1080p of 4K voor een computer."}</li>
          <li>{"Stel hem in als roze wallpaper in de scherm- of achtergrondinstellingen van je apparaat."}</li>
        </ol>
      </Section>
      <Section wide id="shades-heading" title={"Tinten roze achtergrond: fel, baby en licht"}>
        <Table
          caption={"Rozetinten in het menu Tint"}
          head={["Tint", "Hex", "Uitstraling"]}
          rows={[
            ["Roze (standaard)", '#F472B6', "Fel en warm"],
            ["Felroze", "#FF69B4", "Gedurfd en speels"],
            ["Dieproze", "#FF1493", "Stralend, tegen magenta aan"],
            ["Babyroze", '#F4C2C2', "Zacht en teer"],
            ["Pastelroze", "#FFD1DC", "Bleek en rustgevend"],
          ]}
        />
        <p className={p}>
          {"Voor een nog bleker blad heeft de "}<Link href="/backgrounds/light-pink-background" className={link}>{"lichtroze achtergrond"}</Link>{' '}
          {"een eigen set zachte tinten."}</p>
      </Section>
      <Section wide id="aesthetic-heading" title={"Esthetische roze achtergrond: schattige en zachte looks"}>
        <ul className={ul}>
          <li>{"Voor een schattige, esthetische roze achtergrond in één kleur kies je Babyroze, Pastelroze of Poederroze."}</li>
          <li>
            {"Voor roze dat overloopt in perzik of lavendel kies je de stijl Suikerspin of Perzikdroom op de"}{' '}
            <Link href="/backgrounds/aesthetic-background" className={link}>{"Esthetische achtergrond"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Afbeeldingen en ontwerpen met roze achtergrond in HD"}>
        <p className={p}>
          {"Alle roze achtergronden downloaden als verliesvrije PNG, scherp op elk formaat: 1080p HD, 2K, 4K, Telefoon of een eigen formaat tot 8192 × 8192 voor stories, banners en dia’s. Voeg je eigen tekst of vormen toe in elke ontwerpapp."}</p>
      </Section>
    </div>
  )
}
