import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Background (nl), translated from the English GreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Groene achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm groen maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F (Esc om te stoppen)"],
            ["Een tint groen kiezen", "Kies er een in het menu Tint, zoals Smaragd, Lichtgroen of Donkergroen"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden en kies een formaat"],
            ["Een webpagina een groene achtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Preview, download en CSS gebruiken de gekozen tint. Elke PNG is een egale groene achtergrond in één kleur, zonder watermerk of account. Dit is een decoratief, rustgevend groen; om een video-achtergrond weg te keyen gebruik je de"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Greenscreen-achtergrond"}</Link> {"."}</p>
      </Section>
      <Section wide id="images-heading" title={"Groene achtergrond in HD: download een PNG in hoge resolutie"}>
        <p className={p}>{"Download gratis een afbeelding met groene achtergrond in HD in een van deze formaten:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) en 2K (2560 × 1440) voor dia’s, video’s en fotobewerking."}</li>
          <li>{"4K (3840 × 2160) als je een groene achtergrond in hoge resolutie nodig hebt voor prints of tv’s."}</li>
          <li>{"Telefoon (1080 × 2400) voor een groene telefoonwallpaper of story-achtergrond."}</li>
          <li>{"Een eigen formaat tot 8192 × 8192 voor banners, gedrukte doeken en thumbnails."}</li>
        </ul>
        <p className={p}>{"Elk bestand is een verliesvrije PNG, dus het groen blijft scherp en egaal als je erop verder werkt."}</p>
      </Section>
      <Section wide id="design-heading" title={"Ontwerpideeën voor een groene achtergrond: stijlvolle en elegante looks"}>
        <ul className={ul}>
          <li>{"Elegant: kies Jagersgroen of Donkergroen en voeg witte of gouden tekst toe voor uitnodigingen en oorkondes."}</li>
          <li>{"Fris en natuurlijk: kies Smaragd of Grasgroen voor flyers over milieu, gezondheid of tuinieren."}</li>
          <li>
            {"Stijlvolle groene verloopachtergrond: kies de stijl Bos op de"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Verloopachtergrond"}</Link>{", die donker petrol laat overlopen in zacht groen."}</li>
          <li>
            {"Groen gemengd met andere zachte kleuren: de stijl Muntmix van de"}{' '}
            <Link href="/backgrounds/pastel-background" className={link}>{"Pastel achtergrond"}</Link> {"mengt munt, lavendel en perzik."}</li>
        </ul>
      </Section>
      <Section wide id="shades-heading" title={"Lichtgroene achtergrond en andere tinten groene achtergrond"}>
        <Table
          caption={"Groentinten in het menu Tint"}
          head={["Tint", "Hex", "Uitstraling"]}
          rows={[
            ["Groen (standaard)", '#16A34A', "Fris bladgroen"],
            ["Lichtgroen", "#90EE90", "Zachte lichtgroene achtergrond"],
            ["Pistache", '#93C572', "Gedempt pistachegroen"],
            ["Limoengroen / Grasgroen", "#32CD32 / #4CBB17", "Fel en vrolijk"],
            ["Smaragd / Munt", "#50C878 / #3EB489", "Fris, licht blauwig groen"],
            ["Bosgroen / Jagersgroen / Donkergroen", '#228B22 / #355E3B / #006400', "Diep en rustig"],
            ["Olijf", '#808000', "Aards geelgroen"],
          ]}
        />
        <p className={p}>
          {"Voor een lichtgroene achtergrond kies je Lichtgroen; voor een pistachegroene achtergrond kies je Pistache. Gebruik op beide donkere tekst. Voor een donkerdere look kies je Donkergroen of Jagersgroen met witte tekst."}</p>
      </Section>
      <Section wide id="white-heading" title={"Groene achtergrond met wit: groen-witte looks"}>
        <p className={p}>
          {"Deze pagina maakt één effen groen. Voor een groen-witte achtergrond download je een groene PNG en voeg je witte tekst, een witte rand of witte vormen toe in je editor, of druk je op CSS kopiëren en zet je witte tekst op je webpagina. Voor een vooral witte look met een vleugje groen kies je Lichtgroen, of begin je met de"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Witte achtergrond"}</Link> {"en voeg je er groen aan toe."}</p>
      </Section>
    </div>
  )
}
