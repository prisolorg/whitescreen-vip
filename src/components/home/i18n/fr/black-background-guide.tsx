import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Black Background (fr), translated from the English BlackBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlackBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond noir : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de noir", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F"],
            ["Choisir une nuance de noir", "Choisissez-en une dans le menu Teinte (Noir pur par défaut)"],
            ["Quitter le plein écran", "Appuyez sur Échap ou sur le X dans le coin"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez 1080p, 2K, 4K, Téléphone ou une taille personnalisée"],
            ["Utiliser du noir dans une page web ou une appli", "Appuyez sur Copier le CSS pour copier background: #000000;"],
          ]}
        />
        <p className={p}>
          {"Chaque téléchargement est un PNG sans perte en noir uni, sans bruit ni filigrane. Pour garder un écran noir allumé pendant des heures, utilisez l’ "}<Link href="/black-screen" className={link}>{"Écran Noir"}</Link>{", qui peut empêcher votre écran de se mettre en veille."}</p>
        <p className={p}>{"Rien à installer, aucune inscription. Ajoutez la page à vos favoris et un fond noir est à portée de doigt sur n’importe quel appareil."}</p>
      </Section>
      <Section wide id="pure-heading" title={"Fond noir intégral : #000000 pur d’un bord à l’autre"}>
        <p className={p}>
          {"La couleur est le noir pur, la valeur la plus sombre qu’un écran puisse afficher. En plein écran, un fond noir pur couvre chaque pixel, sans barres ni onglets."}</p>
        <Table
          caption={"Codes couleur du noir pur"}
          head={["Format", "Valeur"]}
          rows={[
            ["HEX", '#000000'],
            ["RGB", "rgb(0, 0, 0)"],
            ["HSL", "hsl(0, 0%, 0%)"],
          ]}
        />
        <p className={p}>{"L’obscurité d’un fond noir intégral dépend de votre écran :"}</p>
        <ul className={ul}>
          <li><strong className="text-foreground">{"OLED et AMOLED :"}</strong> {"complètement noir, car les pixels s’éteignent."}</li>
          <li><strong className="text-foreground">{"LCD :"}</strong> {"gris très foncé dans une pièce sombre, car le rétroéclairage reste allumé."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Fond noir doux : un presque-noir plus reposant"}>
        <p className={p}>
          {"Vous voulez un fond noir plus doux pour les yeux ? Ouvrez le menu Teinte et choisissez un presque-noir comme Noir nuit (#1B1B1B) ou Anthracite (#36454F). L’aperçu, le téléchargement et le CSS utilisent la nuance choisie. Pour d’autres teintes sombres et douces, voyez le"}{' '}
          <Link href="/backgrounds/dark-background" className={link}>{"Fond sombre"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
