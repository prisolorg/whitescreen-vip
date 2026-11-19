import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Aesthetic Background (nl), translated from the English AestheticBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function AestheticBackgroundGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Esthetische achtergrond: toon hem schermvullend of download hem"}>
        <Table
          caption={"Zo gebruik je deze pagina"}
          head={["Je wilt", "Doe dit"]}
          rows={[
            ["Het scherm ermee vullen", "Druk op Volledig scherm, tik twee keer op de preview of druk op F (Esc om te stoppen)"],
            ["Een kleursfeer kiezen", "Kies er een in het menu Stijl, zoals Lavendelnevel of Saliegroen"],
            ["Opslaan als afbeelding", "Druk op PNG downloaden: 1080p, 2K, 4K, Telefoon (1080 × 2400) of een eigen formaat"],
            ["Hem gebruiken op een webpagina", "Druk op CSS kopiëren"],
          ]}
        />
        <p className={p}>
          {"Een esthetische achtergrond is een zachte, rustige afbeelding met tere kleuren en zonder drukke details, zodat alles wat je erop zet opvalt. Elke achtergrond hier is een vloeiende diagonale mix van drie lichte kleuren. Preview, download en CSS volgen de gekozen stijl, en elke esthetische achtergrond is een gratis, verliesvrije PNG zonder watermerk."}</p>
      </Section>
      <Section wide id="design-heading" title={"Ontwerpideeën voor een esthetische achtergrond"}>
        <Table
          caption={"Stijlen in het menu Stijl"}
          head={["Stijl", "Kleuren", "Ideaal voor"]}
          rows={[
            ["Perzikdroom (standaard)", "Perzik, roze, maagdenpalmblauw", "Telefoonwallpapers, stories"],
            ["Lavendelnevel", "Lavendel, lila, hemelsblauw", "Dromerige, rustige ontwerpen"],
            ["Suikerspin", "Roze, poederroze, babyblauw", "Schattige, speelse posts"],
            ["Roze zonsondergang", "Perzik, licht orchidee, roze", "Warme, romantische looks"],
            ["Saliegroen", "Salie, zachtgroen, munt", "Minimalistische, natuurlijke ontwerpen"],
            ["Vintage roze", "Oudroze, poederroze, taupe", "Retro, gedempte moodboards"],
          ]}
        />
        <ul className={ul}>
          <li>{"Gebruik donkergrijze, marineblauwe of diep pruimkleurige tekst op een esthetische achtergrond. Witte tekst is moeilijk te lezen op deze lichte kleuren."}</li>
          <li>{"Laat ruimte rond je woorden; het egale verloop maakt een esthetisch achtergrondontwerp prettig om naar te kijken."}</li>
          <li>
            {"Voor blekere kleuren probeer je de "}<Link href="/backgrounds/pastel-background" className={link}>{"Pastel achtergrond"}</Link>{"; voor fellere kleuren de "}<Link href="/backgrounds/gradient-background" className={link}>{"Verloopachtergrond"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="uses-heading" title={"Esthetische achtergrond voor telefoon, website of portfolio"}>
        <p className={p}>
          {"Voor een staand telefoonscherm download je de esthetische achtergrond in het formaat Telefoon. Voor een website geeft CSS kopiëren je het verloop als code. Voor een portfoliovoorblad of dia download je in 1080p of 4K en zet je de PNG achter je tekst."}</p>
      </Section>
    </div>
  )
}
