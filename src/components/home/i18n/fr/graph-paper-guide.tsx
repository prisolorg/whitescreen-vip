import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Graph Paper (fr), translated from the English GraphPaperGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GraphPaperGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Papier quadrillé : affichez la grille en plein écran ou téléchargez-la"}>
        <p className={p}>
          {"Papier quadrillé gratuit, aussi appelé papier millimétré ou papier à carreaux : des lignes fines autour de chaque petit carreau et une ligne épaisse tous les 5 carreaux, comme dans un cahier de maths."}</p>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de la grille", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F"],
            ["Changer la couleur de la grille", "Choisissez Grille bleue, verte, grise, rose ou sombre, ou Bloc jaune dans le menu Style"],
            ["L’enregistrer ou l’imprimer", "Appuyez sur Télécharger le PNG, puis choisissez une taille"],
            ["Utiliser la grille dans une page web", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>{"L’aperçu, le téléchargement et le CSS utilisent le style choisi. Sans inscription ni filigrane."}</p>
      </Section>
      <Section wide id="print-heading" title={"Papier quadrillé à imprimer : sur Letter ou A4"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Appuyez sur Télécharger le PNG et saisissez une taille personnalisée : 2550 × 3300 pour le format Letter ou 2480 × 3508 pour l’A4."}</li>
          <li>{"Ouvrez l’image et imprimez-la avec Ajuster à la page."}</li>
          <li>{"Choisissez Grille grise pour une page neutre, ou Grille bleue pour le look classique du cahier."}</li>
        </ol>
        <p className={p}>
          {"Il n’y a pas de téléchargement PDF du papier quadrillé. Pour obtenir un PDF, choisissez Enregistrer au format PDF dans la boîte d’impression au lieu d’une imprimante."}</p>
      </Section>
      <Section wide id="online-heading" title={"Papier quadrillé en ligne : dessinez, décalquez ou utilisez-le en fond"}>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Dessin et calque :"}</strong> {"passez en plein écran, montez la luminosité et posez une feuille fine sur une tablette pour décalquer le long de la grille, ou préparez du pixel art et du lettering."}</li>
          <li>
            <strong className="text-foreground">{"Images et fonds :"}</strong> {"enregistrez une image de papier quadrillé en 1080p ou 4K pour des diapositives et des vidéos, ou au format Téléphone pour un fond d’écran."}</li>
        </ul>
      </Section>
      <Section wide id="size-heading" title={"Taille des carreaux du papier quadrillé : quelle taille font-ils ?"}>
        <p className={p}>
          {"La grille s’adapte à l’image : il y a toujours environ 54 petits carreaux sur le petit côté, avec une ligne épaisse tous les 5. Imprimé sur Letter ou A4, chaque petit carreau mesure environ 4 mm, une bonne taille pour les devoirs de maths."}</p>
        <p className={p}>
          {"Les lignes n’ont pas de mesure fixe : pour un papier quadrillé exact de 5 mm ou 1 cm, utilisez un modèle aux dimensions précises."}</p>
      </Section>
      <Section wide id="blank-heading" title={"Papier quadrillé vierge : une grille sans chiffres"}>
        <p className={p}>
          {"La grille n’a ni axes, ni chiffres, ni légendes. Tracez vos propres axes pour un graphique en courbes, en barres ou un repère, ou laissez-la vide pour vos notes. Pour une page unie sans lignes, utilisez le"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Fond blanc"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
