import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Yellow Background (fr), translated from the English YellowBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function YellowBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond jaune : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de jaune", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F"],
            ["Choisir une nuance de jaune", "Choisissez-en une dans le menu Teinte, comme Citron, Or ou Jaune clair"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez une taille"],
            ["Mettre une page web sur fond jaune", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"L’aperçu, le téléchargement et le CSS utilisent la nuance choisie. Chaque PNG est un fond jaune uni d’une seule couleur, sans filigrane ni inscription."}</p>
      </Section>
      <Section wide id="images-heading" title={"Images de fond jaune HD : 1080p, 4K et format téléphone"}>
        <p className={p}>{"Enregistrez des fonds jaunes en PNG sans perte, avec une couleur nette et uniforme :"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) et 2K (2560 × 1440) pour les diapositives, miniatures et vidéos."}</li>
          <li>{"4K (3840 × 2160) pour les téléviseurs et le montage vidéo."}</li>
          <li>{"Téléphone (1080 × 2400) pour un fond d’écran de verrouillage ou d’accueil."}</li>
          <li>{"Une taille personnalisée jusqu’à 8192 × 8192 pour les bannières, publications ou un fond de retouche photo."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Fond jaune clair : des nuances douces et pâles"}>
        <p className={p}>
          {"Pour un fond jaune clair, ouvrez le menu Teinte et choisissez Jaune clair (#FFFFE0), le plus pâle, ou Jaune pastel (#FDFD96), un ton beurre doux. Les deux sont assez doux pour y poser du texte foncé."}</p>
      </Section>
      <Section wide id="design-heading" title={"Design de fond jaune : doré, vif et mélangé"}>
        <Table
          caption={"Nuances de jaune du menu Teinte"}
          head={["Teinte", "Hex", "Rendu"]}
          rows={[
            ["Jaune (par défaut)", "#FACC15", "Chaud et ensoleillé"],
            ["Jaune pur", "#FFFF00", "Le jaune le plus vif qu’affiche un écran"],
            ["Citron", "#FFF700", "Frais et acidulé"],
            ["Or", "#FFD700", "Doré et riche"],
            ["Ambre", "#FFBF00", "Plus profond, proche de l’orange"],
          ]}
        />
        <p className={p}>
          {"Vous voulez un fond jaune mêlé de blanc ou d’autres couleurs douces ? Choisissez le style Citron menthe sur le"}{' '}
          <Link href="/backgrounds/pastel-background" className={link}>{"Fond pastel"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
