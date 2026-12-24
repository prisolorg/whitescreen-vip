import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Office Background for Zoom (nl), translated from the English VirtualOfficeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function VirtualOfficeBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Kantoorachtergrond voor Zoom: download en voeg hem toe"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Kies een kleur in het menu Stijl, zoals Leisteen, Warm hout of Marinestudio."}</li>
          <li>{"Druk op PNG downloaden en kies 1080p. Dat past bij het 16:9-beeld van een webcam."}</li>
          <li>{"Open in je videoapp de achtergrondinstellingen, voeg een afbeelding toe en selecteer de PNG."}</li>
        </ol>
        <p className={p}>
          {"Deze kantoorachtergrond voor Zoom is een strakke studio-set, geen foto van een kamer: een zachte lichtgloed achter je hoofd die naar de randen donkerder wordt. Zonder boekenplanken, planten of ramen heeft de virtuele achtergrond niets om rond je haar en schouders weg te knippen, dus hij blijft netjes in een gesprek."}</p>
      </Section>
      <Section wide id="virtual-heading" title={"Virtuele kantoorachtergrond voor Zoom, Teams en Meet"}>
        <p className={p}>
          {"Dezelfde PNG werkt als virtuele kantoorachtergrond in elke app waarin je een eigen afbeelding kunt uploaden, waaronder Teams en Google Meet. Voor de strakste randen ga je voor een effen muur zitten met licht op je gezicht; een"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Greenscreen-achtergrond"}</Link> {"achter je geeft de scherpste uitsnede."}</p>
      </Section>
      <Section wide id="professional-heading" title={"Professionele kantoorachtergrond voor Zoom-vergaderingen"}>
        <Table
          caption={"Stijlen in het menu Stijl"}
          head={["Stijl", "Uitstraling", "Ideaal voor"]}
          rows={[
            ["Leisteen (standaard)", "Antracietgrijs, zacht midden", "Formele vergaderingen, sollicitaties"],
            ["Zachtgrijs", "Lichtgrijs", "Lichte, vriendelijke gesprekken"],
            ["Warm hout", "Warm bruin, als een kamer met houten lambrisering", "Klantgesprekken, gezellig kantoor"],
            ["Marinestudio", "Diepblauw", "Zakelijke en financiële vergaderingen"],
            ["Bosgroen", "Gedempt groen", "Rustige teamgesprekken"],
            ["Pruim", "Gedempt paars", "Creatief werk"],
          ]}
        />
        <ul className={ul}>
          <li>{"Voor een sollicitatiegesprek of formele achtergrond ogen Leisteen of Marinestudio het serieust."}</li>
          <li>{"Draag een andere kleur dan de achtergrond, zodat de rand om je heen scherp blijft."}</li>
        </ul>
      </Section>
      <Section wide id="home-heading" title={"Thuiskantoorachtergrond voor Zoom"}>
        <p className={p}>
          {"Werk je thuis? Deze kantoorachtergrond voor Zoom verbergt de was, de keuken en de gang achter je. Licht maakt het grootste verschil in hoe echt het eruitziet: zet een lamp of raam voor je, of gebruik"}{' '}
          <Link href="/zoom-lighting" className={link}>{"Verlichting voor Videogesprekken"}</Link> {"op een tweede scherm om je gezicht te belichten."}</p>
      </Section>
      <Section wide id="free-heading" title={"Gratis HD-kantoorachtergrond voor Zoom"}>
        <p className={p}>
          {"Elke stijl downloadt gratis als verliesvrije PNG, zonder account of watermerk: 1080p HD, 2K, 4K of een eigen formaat tot 8192 × 8192. Druk op CSS kopiëren om dezelfde kantoorset op een webpagina te gebruiken."}</p>
      </Section>
    </div>
  )
}
