import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Black Background (nl), translated from the English BlackBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlackBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Zwarte achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm zwart maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F"],
            ["Een tint zwart kiezen", "Kies er een in het menu Tint (Puur zwart is standaard)"],
            ["Volledig scherm verlaten", "Druk op Esc of op de X in de hoek"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden en kies 1080p, 2K, 4K, Telefoon of een eigen formaat"],
            ["Zwart gebruiken in een webpagina of app", "Druk op CSS kopiëren om background: #000000; te kopiëren"],
          ]}
        />
        <p className={p}>
          {"Elke download is een verliesvrije PNG in egaal zwart, zonder ruis of watermerk. Wil je een zwart scherm urenlang aan houden, gebruik dan "}<Link href="/black-screen" className={link}>{"Zwart Scherm"}</Link>{", dat kan voorkomen dat je scherm in slaapstand gaat."}</p>
        <p className={p}>{"Niets te installeren, geen account. Zet de pagina bij je bladwijzers en een zwarte achtergrond is op elk apparaat één tik verwijderd."}</p>
      </Section>
      <Section wide id="pure-heading" title={"Volledig zwarte achtergrond: puur #000000 van rand tot rand"}>
        <p className={p}>
          {"De kleur is puur zwart, de donkerste waarde die een scherm kan tonen. Schermvullend bedekt een puur zwarte achtergrond elke pixel, zonder balken of tabbladen."}</p>
        <Table
          caption={"Kleurcodes van puur zwart"}
          head={["Formaat", "Waarde"]}
          rows={[
            ["HEX", '#000000'],
            ["RGB", "rgb(0, 0, 0)"],
            ["HSL", "hsl(0, 0%, 0%)"],
          ]}
        />
        <p className={p}>{"Hoe donker een volledig zwarte achtergrond eruitziet, hangt af van je scherm:"}</p>
        <ul className={ul}>
          <li><strong className="text-foreground">{"OLED en AMOLED:"}</strong> {"volledig zwart, omdat de pixels uitgaan."}</li>
          <li><strong className="text-foreground">{"LCD:"}</strong> {"heel donkergrijs in een donkere kamer, omdat de achtergrondverlichting aan blijft."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Zachte zwarte achtergrond: een rustiger bijna-zwart"}>
        <p className={p}>
          {"Wil je een zwarte achtergrond die zachter is voor je ogen? Open het menu Tint en kies een bijna-zwart zoals Nachtzwart (#1B1B1B) of Antraciet (#36454F). Preview, download en CSS gebruiken de gekozen tint. Voor meer zachte donkere tinten, zie de"}{' '}
          <Link href="/backgrounds/dark-background" className={link}>{"Donkere achtergrond"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
