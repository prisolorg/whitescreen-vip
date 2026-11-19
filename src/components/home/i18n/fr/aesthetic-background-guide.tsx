import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Aesthetic Background (fr), translated from the English AestheticBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function AestheticBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond esthétique : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["En remplir l’écran", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F (Échap pour quitter)"],
            ["Choisir une ambiance de couleur", "Choisissez-en une dans le menu Style, comme Brume lavande ou Calme sauge"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG : 1080p, 2K, 4K, Téléphone (1080 × 2400) ou une taille personnalisée"],
            ["L’utiliser sur une page web", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"Un fond esthétique est une image douce et calme, aux couleurs délicates et sans détails chargés, pour que tout ce que vous posez dessus ressorte. Chacun ici est un mélange diagonal fluide de trois couleurs claires. L’aperçu, le téléchargement et le CSS suivent le style choisi, et chaque fond esthétique est un PNG gratuit et sans perte, sans filigrane."}</p>
      </Section>
      <Section wide id="design-heading" title={"Idées de design de fond esthétique"}>
        <Table
          caption={"Styles du menu Style"}
          head={["Style", "Couleurs", "Idéal pour"]}
          rows={[
            ["Rêve de pêche (par défaut)", "Pêche, rose, bleu pervenche", "Fonds d’écran de téléphone, stories"],
            ["Brume lavande", "Lavande, lilas, bleu ciel", "Designs rêveurs et calmes"],
            ["Barbe à papa", "Rose, rose poudré, bleu layette", "Publications mignonnes et ludiques"],
            ["Coucher rosé", "Pêche, orchidée pâle, rose", "Looks chaleureux et romantiques"],
            ["Calme sauge", "Sauge, vert tendre, menthe", "Designs minimalistes et naturels"],
            ["Rose vintage", "Vieux rose, rose poudré, taupe", "Moodboards rétro et sourds"],
          ]}
        />
        <ul className={ul}>
          <li>{"Utilisez un texte gris foncé, bleu marine ou prune profond sur un fond esthétique. Le texte blanc est difficile à lire sur ces couleurs claires."}</li>
          <li>{"Laissez de l’espace autour de vos mots ; c’est le dégradé uni qui rend un design de fond esthétique agréable à l’œil."}</li>
          <li>
            {"Pour des couleurs plus pâles, essayez le "}<Link href="/backgrounds/pastel-background" className={link}>{"Fond pastel"}</Link>{" ; pour des couleurs plus vives, le "}<Link href="/backgrounds/gradient-background" className={link}>{"Fond dégradé"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="uses-heading" title={"Fond esthétique pour téléphone, site web ou dossier"}>
        <p className={p}>
          {"Pour un écran de téléphone en portrait, téléchargez le fond esthétique au format Téléphone. Pour un site web, Copier le CSS vous donne le dégradé en code. Pour la page de garde d’un dossier ou une diapositive, téléchargez en 1080p ou 4K et placez le PNG derrière votre texte."}</p>
      </Section>
    </div>
  )
}
