import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Neon Background (fr), translated from the English NeonBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function NeonBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond néon : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran d’une lueur néon", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F (Échap pour quitter)"],
            ["Choisir les couleurs néon", "Choisissez une paire dans le menu Style, comme Bleu et violet ou Citron vert et magenta"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG : 1080p, 2K, 4K, Téléphone (1080 × 2400) ou une taille personnalisée"],
            ["Mettre une page web sur fond néon", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"Chaque fond néon se compose de deux nuages de couleur lumineux sur une base presque noire, comme des tubes néon qui éclairent une pièce sombre. L’aperçu, le téléchargement et le CSS suivent le style choisi. Chaque fond néon est un PNG gratuit et sans perte, sans filigrane. Placez le texte et les icônes sur les zones plus sombres, où ils restent lisibles."}</p>
      </Section>
      <Section wide id="light-heading" title={"Fond néon comme lumière pour chambres, streams et stories"}>
        <ul className={ul}>
          <li>{"Affichez le fond néon en plein écran sur un téléviseur ou un écran dans une pièce sombre, comme lumière néon derrière un bureau, un stream ou une fête."}</li>
          <li>{"Pour une story Instagram ou un fond d’écran de téléphone, téléchargez la taille Téléphone (1080 × 2400) ; elle est nette sur les écrans HD."}</li>
          <li>
            {"Vous préférez une lueur ronde sur le visage ? Le "}<Link href="/ring-light" className={link}>{"Ring light"}</Link> {"transforme votre écran en anneau lumineux blanc, rose, bleu ou violet."}</li>
        </ul>
      </Section>
      <Section wide id="colors-heading" title={"Couleurs du fond néon"}>
        <Table
          caption={"Styles néon du menu Style"}
          head={["Style", "Couleurs lumineuses", "Ambiance"]}
          rows={[
            ["Cyan et rose (par défaut)", "Cyan électrique, rose vif", "Rétro-futuriste classique"],
            ["Bleu et violet", "Bleu vif, violet", "Ville nocturne froide"],
            ["Citron vert et magenta", "Vert acide, magenta", "Tapageur et ludique"],
            ["Orange et bleu", "Orange, bleu ciel", "Lueur chaude de coucher de soleil"],
            ["Rouge et aqua", "Rouge, aqua", "Audacieux et dramatique"],
          ]}
        />
        <p className={p}>
          {"Les cinq fonds néon partagent la même base presque noire. Pour une seule couleur calme au lieu d’un fond néon coloré, essayez le"}{' '}
          <Link href="/backgrounds/purple-background" className={link}>{"Fond violet"}</Link> {"ou le"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Fond noir"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
