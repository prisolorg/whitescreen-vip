import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * White Background (nl), translated from the English WhiteBackgroundGuide: same sections, ids, tables and links.
 * Target keyword: witte achtergrond. Button and menu names match the nl interface.
 */
export function WhiteBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Witte achtergrond: op volledig scherm tonen of downloaden"}>
        <p className={p}>{"Op deze pagina krijg je een effen witte achtergrond op twee manieren: live op je scherm of als afbeelding. Beide zijn puur #FFFFFF, zonder iets erop."}</p>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[["Je scherm wit maken", "Druk op Volledig scherm, tik twee keer op het voorbeeld of druk op F"], ["Een tint wit kiezen", "Kies er een in het menu Tint, zoals Ivoor of Crème (Zuiver wit is de standaard)"], ["Volledig scherm verlaten", "Druk op Esc of op het kruisje in de hoek"], ["Opslaan als afbeelding", "Druk op PNG downloaden en kies een formaat"], ["Wit gebruiken in een website of app", "Druk op CSS kopiëren om background: #FFFFFF; te kopiëren"]]}
        />
        <p className={p}>{"Niets te installeren en geen account nodig. Zet de pagina in je bladwijzers en een witte achtergrond is één tik weg op elke telefoon, tablet, laptop of tv-browser."}</p>
      </Section>

      <Section wide id="screen-heading" title={"Witte achtergrond of wit scherm: wat heb je nodig?"}>
        <p className={p}>{"Beide tonen hetzelfde zuivere wit. Het verschil zit in de bediening:"}</p>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Deze pagina:"}</strong> {"een weergave op volledig scherm plus een PNG-download en CSS-code, voor afbeeldingen, achtergronden en ontwerpen."}
          </li>
          <li>
            <strong className="text-foreground"><Link href="/" className={link}>{"Wit scherm"}</Link>:</strong> {"een wit scherm met helderheid, warmte en scherm-aan-houden, als lamp, om over te trekken en om je scherm te testen."}
          </li>
        </ul>
        <p className={p}>{"Wil je een witte afbeelding tonen in plaats van opslaan? Gebruik het witte scherm, dat je scherm aan houdt."}</p>
      </Section>

      <Section wide id="pure-heading" title={"Volledig witte achtergrond: puur, helder #FFFFFF"}>
        <p className={p}>{"Een volledig witte achtergrond vult elke pixel van rand tot rand, zonder browserbalken zodra je naar volledig scherm gaat. De kleur is zuiver wit, de helderste waarde die een scherm kan tonen:"}</p>
        <Table
          caption={"Kleurcodes van zuiver wit"}
          head={["Formaat", "Waarde"]}
          rows={[
            ['HEX', '#FFFFFF'],
            ['RGB', 'rgb(255, 255, 255)'],
            ['HSL', 'hsl(0, 0%, 100%)'],
          ]}
        />
        <p className={p}>{"Zo ziet een zuiver witte achtergrond er zo helder mogelijk uit:"}</p>
        <ul className={ul}>
          <li>{"Zet de schermhelderheid op maximaal."}</li>
          <li>{"Zet nachtmodus en blauwlichtfilters uit, die wit geel kleuren."}</li>
          <li>{"Ga naar volledig scherm, zodat geen menu’s of tabbladen de witte achtergrond onderbreken."}</li>
        </ul>
      </Section>

      <Section wide id="images-heading" title={"Witte achtergrond als afbeelding: HD, 4K en telefoonformaat"}>
        <p className={p}>{"Elke download is een verliesvrije PNG, dus de witte achtergrondafbeelding heeft geen compressieruis of grijzige randen."}</p>
        <Table
          caption={"Afbeeldingsformaten"}
          head={["Formaat", "Pixels", "Geschikt voor"]}
          rows={[["1080p HD", "1920 × 1080", "Presentaties, video’s en de meeste monitoren"], ["2K", "2560 × 1440", "Laptops en gamingmonitoren"], ["4K", "3840 × 2160", "4K-tv’s, monitoren en videobewerking"], ["Telefoon", "1080 × 2400", "Een witte achtergrond voor je vergrendel- of beginscherm"], ["Eigen formaat", "Tot 8192 × 8192", "Vierkante posts, stories of elk exact formaat"]]}
        />
      </Section>
    </div>
  )
}
