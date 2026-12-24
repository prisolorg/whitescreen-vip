import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Graph Paper (nl), translated from the English GraphPaperGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GraphPaperGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Ruitjespapier: toon het raster schermvullend of download het"}>
        <p className={p}>
          {"Gratis ruitjespapier, ook wel millimeterpapier of grafiekpapier: dunne lijnen rond elk klein vakje en een dikkere lijn om de 5 vakjes, net als in een rekenschrift."}</p>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm vullen met het raster", "Druk op Volledig scherm, tik twee keer op de preview of druk op F"],
            ["De kleur van het raster veranderen", "Kies Blauw, Groen, Grijs, Roze of Donker raster, of Geel blok in het menu Stijl"],
            ["Opslaan of afdrukken", "Druk op PNG downloaden en kies een formaat"],
            ["Het raster gebruiken in een webpagina", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>{"Preview, download en CSS gebruiken de gekozen stijl. Geen account, geen watermerk."}</p>
      </Section>
      <Section wide id="print-heading" title={"Ruitjespapier printen: op Letter of A4"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Druk op PNG downloaden en vul een eigen formaat in: 2550 × 3300 voor Letter of 2480 × 3508 voor A4."}</li>
          <li>{"Open de afbeelding en druk hem af met Aanpassen aan pagina."}</li>
          <li>{"Kies Grijs raster voor een neutrale pagina of Blauw raster voor de klassieke schriftlook."}</li>
        </ol>
        <p className={p}>
          {"Er is geen pdf-download van het ruitjespapier. Voor een pdf kies je Opslaan als pdf in het afdrukvenster in plaats van een printer."}</p>
      </Section>
      <Section wide id="online-heading" title={"Ruitjespapier online: tekenen, overtrekken of als achtergrond"}>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Tekenen en overtrekken:"}</strong> {"ga naar volledig scherm, zet de helderheid hoog en leg dun papier op een tablet om langs het raster over te trekken, of plan pixelart en handlettering."}</li>
          <li>
            <strong className="text-foreground">{"Afbeeldingen en achtergronden:"}</strong> {"sla een afbeelding van ruitjespapier op in 1080p of 4K voor dia’s en video’s, of in Telefoon-formaat als achtergrond."}</li>
        </ul>
      </Section>
      <Section wide id="size-heading" title={"Vakjesgrootte van ruitjespapier: hoe groot zijn de vakjes?"}>
        <p className={p}>
          {"Het raster schaalt mee met de afbeelding: er passen altijd ongeveer 54 kleine vakjes langs de korte zijde, met een dikke lijn om de 5. Afgedrukt op Letter of A4 is elk klein vakje ongeveer 4 mm, een goede maat voor rekenhuiswerk."}</p>
        <p className={p}>
          {"De lijnen hebben geen vaste maat: voor exact ruitjespapier van 5 mm of 1 cm gebruik je een sjabloon met precieze maten."}</p>
      </Section>
      <Section wide id="blank-heading" title={"Leeg ruitjespapier: een raster zonder cijfers"}>
        <p className={p}>
          {"Het raster heeft geen assen, cijfers of labels. Teken je eigen assen voor een lijndiagram, staafdiagram of assenstelsel, of laat het leeg voor aantekeningen. Voor een gladde pagina zonder lijnen gebruik je de"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Witte achtergrond"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
