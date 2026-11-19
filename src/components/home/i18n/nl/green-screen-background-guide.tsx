import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Screen Background (nl), translated from the English GreenScreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenScreenBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Greenscreen-achtergrond: toon of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Van een scherm een greenscreen maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F (Esc om te stoppen)"],
            ["Het groen kiezen", "Kies Digitaal groen (#00FF00) of Chromagroen (#00B140) in het menu Tint"],
            ["Een groene afbeelding voor videobewerking", "Druk op PNG downloaden: 1080p, 2K, 4K, Telefoon (1080 × 2400) of een eigen formaat"],
            ["Een groene webpagina of overlay", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Een greenscreen-achtergrond, ook wel groene achtergrond of chroma key-achtergrond, is een egaal groen dat videosoftware kan herkennen en vervangen. Digitaal groen is het helderst en werkt het best op een scherm en bij het bewerken; Chromagroen is het donkerdere groen van studiodoeken en -verf. De download is een gratis, verliesvrije PNG van het exacte groen, zonder watermerk."}</p>
      </Section>
      <Section wide id="backgrounds-heading" title={"Achtergronden voor achter je met een greenscreen"}>
        <p className={p}>
          {"Zodra je de greenscreen-achtergrond hebt weggekeyd, heb je een afbeelding nodig om ervoor in de plaats te tonen. Elke afbeelding in de"}{' '}
          <Link href="/backgrounds" className={link}>{"Achtergrondbibliotheek"}</Link> {"downloadt gratis als PNG om achter je te zetten:"}</p>
        <ul className={ul}>
          <li>
            {"Kantoor-greenscreen-achtergrond: de "}<Link href="/backgrounds/virtual-office" className={link}>{"Kantoorachtergrond voor Zoom"}</Link>{", in leisteen, warm hout of marineblauw."}</li>
          <li>
            {"Stijlvolle greenscreen-achtergronden: de gloed van de "}<Link href="/backgrounds/neon-background" className={link}>{"Neonachtergrond"}</Link> {"of een fel verloop."}</li>
          <li>{"Simpel en strak: elke effen kleur, zoals wit, beige of donkergrijs."}</li>
        </ul>
        <p className={p}>
          {"Zet in je video- of streamingapp de greenscreen- of chroma key-optie aan, kies het groen en daarna de afbeelding."}{' '}
          <Link href="/glossary/chroma-key" className={link}>{"Chroma key"}</Link> {"legt uit hoe het wegkeyen werkt."}</p>
      </Section>
      <Section wide id="backdrop-heading" title={"Een tv of monitor als greenscreen-achtergrond gebruiken"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Zet een tv, monitor of tablet achter een klein product of achter je hoofd en schouders."}</li>
          <li>{"Open deze pagina erop en toon de greenscreen-achtergrond schermvullend in Digitaal groen."}</li>
          <li>{"Belicht het onderwerp van voren en zet het wat verder van het scherm, zodat het groene licht er niet op afstraalt."}</li>
          <li>{"Vermijd groene kleding en accessoires; gebruik anders "}<Link href="/blue-screen" className={link}>{"Blauw Scherm"}</Link> {"in plaats daarvan."}</li>
        </ol>
        <p className={p}>
          {"Een greenscreen ter grootte van een scherm werkt voor close-ups, productfoto’s en webcambeeld; voor een opname van top tot teen heb je nog steeds een groot doek of een muur nodig."}</p>
      </Section>
    </div>
  )
}
