import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Gold Background (fr), translated from the English GoldBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GoldBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond doré : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de doré", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F (Échap pour quitter)"],
            ["Choisir un type d’or", "Choisissez-en un dans le menu Style, comme Or brillant, Or rose ou Or blanc"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez une taille"],
            ["Mettre une page web sur fond doré", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"Un fond doré uni ressemble à de la moutarde : chaque fond doré ici est donc un dégradé diagonal de l’ombre à un éclat lumineux, puis retour. Ce changement de lumière lui donne l’aspect du métal. L’aperçu, le téléchargement et le CSS suivent le style choisi, gratuitement et sans filigrane."}</p>
      </Section>
      <Section wide id="golden-heading" title={"Fond doré ou fond or ?"}>
        <p className={p}>
          {"C’est la même chose : « doré » et « or » désignent la couleur chaude et brillante du métal. Chaque style de cette page sert de fond doré pour des invitations, diplômes, diapositives de fête et écrans de soirée. Un texte brun foncé ou noir est le plus lisible par-dessus."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Fond doré en HD et PNG 4K"}>
        <p className={p}>
          {"Chaque fond doré se télécharge en 1080p HD, 2K, 4K, Téléphone (1080 × 2400) ou une taille personnalisée jusqu’à 8192 × 8192. Le PNG est sans perte : un fond doré reste lisse quand vous l’agrandissez pour une bannière ou une impression."}</p>
      </Section>
      <Section wide id="styles-heading" title={"Styles de fond doré : clair, foncé et or rose"}>
        <Table
          caption={"Styles d’or du menu Style"}
          head={["Style", "Rendu", "Idéal pour"]}
          rows={[
            ["Or classique (par défaut)", "Or profond avec un éclat pâle", "La plupart des designs"],
            ["Or brillant", "Or jaune, le plus brillant", "Écrans de fête et de remise de prix"],
            ["Or champagne", "Doré clair et doux", "Mariages, cartes élégantes"],
            ["Or antique", "Or foncé, bords bruns", "Looks vintage et formels"],
            ["Or rose", "Or teinté de rose", "Beauté, mode, anniversaires"],
            ["Or blanc", "Or pâle, proche de l’argent", "Designs épurés et modernes"],
          ]}
        />
      </Section>
      <Section wide id="design-heading" title={"Idées de design élégant avec un fond doré"}>
        <ul className={ul}>
          <li>{"Posez un texte foncé sur Or champagne pour une invitation ou un diplôme élégant."}</li>
          <li>{"Utilisez Or antique derrière un logo blanc ; le blanc se lit bien sur ses coins plus foncés."}</li>
          <li>
            {"Pour une couleur unie et vive plutôt que du métal, essayez le "}<Link href="/backgrounds/yellow-background" className={link}>{"Fond jaune"}</Link>{' '}
            {"ou le plus doux "}<Link href="/backgrounds/beige-background" className={link}>{"Fond beige"}</Link>{"."}</li>
        </ul>
      </Section>
    </div>
  )
}
