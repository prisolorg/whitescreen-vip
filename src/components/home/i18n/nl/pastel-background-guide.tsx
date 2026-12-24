import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pastel Background (nl), translated from the English PastelBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PastelBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Pastel achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm pastel maken", "Druk op Volledig scherm, tik twee keer op de preview of druk op F (Esc om te stoppen)"],
            ["Een pastelmix kiezen", "Kies er een in het menu Stijl, zoals Babyblauwmix of Roze hemel"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden: 1080p, 2K, 4K, Telefoon (1080 × 2400) of een eigen formaat"],
            ["Een webpagina een pastel achtergrond geven", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Elke pastel achtergrond is een zachte diagonale mix van drie lichte kleuren. Preview, download en CSS volgen de gekozen stijl, en elke PNG is gratis, verliesvrij en zonder watermerk. Donkergrijze of marineblauwe tekst leest er goed op, dus een pastel achtergrond is makkelijk te gebruiken voor planners, uitnodigingen, dia’s en wallpapers."}</p>
      </Section>
      <Section wide id="colors-heading" title={"Kleuren en mixen voor een pastel achtergrond"}>
        <Table
          caption={"Pastelstijlen in het menu Stijl"}
          head={["Stijl", "Pastelkleuren", "Sfeer"]}
          rows={[
            ["Muntmix (standaard)", "Munt, lavendel, perzik", "Fris en evenwichtig"],
            ["Babyblauwmix", "Babyblauw, lila, poederroze", "Rustig en luchtig"],
            ["Citroenmunt", "Citroen, munt, lichtblauw", "Licht en zonnig"],
            ["Perzik-lila", "Perzik, lila, zeegroen", "Warm en teer"],
            ["Roze hemel", "Pastelroze, crème, poederblauw", "Zacht en lief"],
          ]}
        />
        <p className={p}>
          {"Pastelkleuren zijn tinten gemengd met veel wit: licht maar weinig verzadigd. Elke pastel achtergrond hieronder mengt er drie tot één achtergrond in pastelkleuren. Voor een kleurrijke pastel achtergrond met meer roze probeer je de stijl Suikerspin of Perzikdroom op de"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Esthetische achtergrond"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Effen pastel achtergrond in één kleur"}>
        <p className={p}>{"Wil je een effen pastel achtergrond zonder mix? Deze losse tinten staan op de pagina’s met effen kleuren:"}</p>
        <ul className={ul}>
          <li>
            {"Pastelroze of Babyroze op de "}<Link href="/backgrounds/pink-background" className={link}>{"Roze achtergrond"}</Link>
          </li>
          <li>
            {"Pastelgeel of Lichtgeel op de "}<Link href="/backgrounds/yellow-background" className={link}>{"Gele achtergrond"}</Link>
          </li>
          <li>
            {"Lavendel of Lila op de "}<Link href="/backgrounds/purple-background" className={link}>{"Paarse achtergrond"}</Link>
          </li>
          <li>
            {"Babyblauw of Hemelsblauw op de "}<Link href="/backgrounds/blue-background" className={link}>{"Blauwe achtergrond"}</Link>
          </li>
        </ul>
      </Section>
    </div>
  )
}
