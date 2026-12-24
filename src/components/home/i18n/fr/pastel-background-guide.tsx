import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pastel Background (fr), translated from the English PastelBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PastelBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond pastel : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de pastel", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F (Échap pour quitter)"],
            ["Choisir un mélange pastel", "Choisissez-en un dans le menu Style, comme Mélange bleu layette ou Ciel rose"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG : 1080p, 2K, 4K, Téléphone (1080 × 2400) ou une taille personnalisée"],
            ["Mettre une page web sur fond pastel", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"Chaque fond pastel est un doux mélange diagonal de trois couleurs pâles. L’aperçu, le téléchargement et le CSS suivent le style choisi, et chaque PNG est gratuit, sans perte et sans filigrane. Un texte gris foncé ou bleu marine se lit bien par-dessus, ce qui rend un fond pastel facile à utiliser pour des agendas, invitations, diapositives et fonds d’écran."}</p>
      </Section>
      <Section wide id="colors-heading" title={"Couleurs et mélanges de fond pastel"}>
        <Table
          caption={"Styles pastel du menu Style"}
          head={["Style", "Couleurs pastel", "Ambiance"]}
          rows={[
            ["Mélange menthe (par défaut)", "Menthe, lavande, pêche", "Frais et équilibré"],
            ["Mélange bleu layette", "Bleu layette, lilas, rose poudré", "Calme et aérien"],
            ["Citron menthe", "Citron, menthe, bleu pâle", "Lumineux et ensoleillé"],
            ["Pêche lilas", "Pêche, lilas, vert d’eau", "Chaud et délicat"],
            ["Ciel rose", "Rose pastel, crème, bleu poudré", "Doux et tendre"],
          ]}
        />
        <p className={p}>
          {"Les couleurs pastel sont des teintes mêlées de beaucoup de blanc : lumineuses mais peu saturées. Chaque fond pastel ci-dessous en mélange trois en un seul fond de couleur pastel. Pour un fond pastel coloré avec plus de rose, essayez le style Barbe à papa ou Rêve de pêche sur le"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Fond esthétique"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Fond pastel uni d’une seule couleur"}>
        <p className={p}>{"Vous voulez un fond pastel uni sans mélange ? Ces nuances simples se trouvent sur les pages de couleurs unies :"}</p>
        <ul className={ul}>
          <li>
            {"Rose pastel ou Rose bébé sur le "}<Link href="/backgrounds/pink-background" className={link}>{"Fond rose"}</Link>
          </li>
          <li>
            {"Jaune pastel ou Jaune clair sur le "}<Link href="/backgrounds/yellow-background" className={link}>{"Fond jaune"}</Link>
          </li>
          <li>
            {"Lavande ou Lilas sur le "}<Link href="/backgrounds/purple-background" className={link}>{"Fond violet"}</Link>
          </li>
          <li>
            {"Bleu layette ou Bleu ciel sur le "}<Link href="/backgrounds/blue-background" className={link}>{"Fond bleu"}</Link>
          </li>
        </ul>
      </Section>
    </div>
  )
}
