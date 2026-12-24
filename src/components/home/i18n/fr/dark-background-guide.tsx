import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Dark Background (fr), translated from the English DarkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function DarkBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond sombre : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran d’une couleur sombre", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F (Échap pour quitter)"],
            ["Choisir le niveau de sombre", "Choisissez une nuance dans le menu Teinte, comme Anthracite, Gris acier ou Jais"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez une taille"],
            ["Mettre une page web sur fond sombre", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"Chaque fond sombre est une couleur unie et simple. L’aperçu, le téléchargement et le CSS suivent la nuance choisie, et chaque fond sombre est un PNG gratuit sans filigrane. Il atténue un second écran la nuit, garde le bureau calme et fait ressortir le texte clair et les photos."}</p>
      </Section>
      <Section wide id="design-heading" title={"Designs de fond sombre stylés"}>
        <ul className={ul}>
          <li>{"Pour un design de fond noir, partez d’une teinte sombre unie et ajoutez un élément lumineux : un texte blanc ou doré, un logo ou un fin trait de couleur."}</li>
          <li>{"Anthracite et Gris acier ont une pointe de bleu, moderne à côté du cyan, du bleu canard ou du blanc."}</li>
          <li>
            {"Pour une lueur sur une base sombre, le "}<Link href="/backgrounds/neon-background" className={link}>{"Fond néon"}</Link> {"illumine le noir de cyan, rose, violet ou vert citron."}</li>
        </ul>
      </Section>
      <Section wide id="black-heading" title={"Fond sombre ou fond noir ?"}>
        <p className={p}>
          {"Ici, un fond sombre est un gris très foncé, de #121212 à #36454F, pas du noir pur. Le gris garde visibles les ombres, les bordures et les photos sombres, et le texte blanc éblouit moins. Pour un vrai noir #000000, où les pixels OLED s’éteignent complètement, utilisez le"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Fond noir"}</Link>{"."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Fond sombre en HD et PNG 4K"}>
        <p className={p}>
          {"Télécharger le PNG propose 1080p HD, 2K, 4K, Téléphone (1080 × 2400) ou une taille personnalisée jusqu’à 8192 × 8192. Le fichier est sans perte : un PNG de fond sombre reste net, sans les blocs tachés qu’affichent souvent les images sombres compressées."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Couleurs de fond sombre et gris de thème sombre"}>
        <Table
          caption={"Nuances sombres du menu Teinte"}
          head={["Teinte", "Hex", "Rendu"]}
          rows={[
            ["Gris mode sombre (par défaut)", '#121212', "Le gris de thème sombre utilisé par de nombreuses applis"],
            ["Noir nuit / Noir raisin", '#1B1B1B / #242124', "Presque noir, doux"],
            ["Jais / Onyx", '#343434 / #353839', "Gris neutre profond"],
            ["Gris acier / Anthracite", '#2A3439 / #36454F', "Gris foncé avec une teinte bleue froide"],
            ["Gris ardoise foncé", '#2F4F4F', "Gris-vert foncé"],
          ]}
        />
      </Section>
      <Section wide id="uses-heading" title={"Fond sombre pour retouche, stories et miniatures"}>
        <ul className={ul}>
          <li>{"Retouche photo : un fond sombre derrière un produit ou un portrait détouré permet de juger facilement les couleurs et les contours."}</li>
          <li>{"Story Instagram ou fond d’écran de téléphone : téléchargez la taille Téléphone (1080 × 2400)."}</li>
          <li>{"Miniatures, bannières et diapositives : téléchargez en 1080p ou 4K et ajoutez un texte clair et épais par-dessus."}</li>
        </ul>
      </Section>
    </div>
  )
}
