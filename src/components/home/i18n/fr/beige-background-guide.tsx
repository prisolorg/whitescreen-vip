import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Beige Background (fr), translated from the English BeigeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BeigeBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond beige : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de beige", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F (Échap pour quitter)"],
            ["Choisir une nuance de beige", "Choisissez-en une dans le menu Teinte, comme Crème, Champagne ou Fauve"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG : 1080p, 2K, 4K, Téléphone (1080 × 2400) ou une taille personnalisée"],
            ["Mettre une page web sur fond beige", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"L’aperçu, le téléchargement et le CSS suivent la nuance choisie. Chaque fond beige est une seule couleur unie, enregistrée en PNG gratuit, sans perte et sans filigrane. Son ton chaud, proche du papier, paraît plus doux que le blanc pur : un fond beige est une base calme pour lire, pour les fonds d’écran et les designs."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Couleurs de fond beige : clair, crème et fauve"}>
        <Table
          caption={"Nuances de beige du menu Teinte"}
          head={["Teinte", "Hex", "Rendu"]}
          rows={[
            ["Beige (par défaut)", "#EADBC8", "Sable chaud, comme du papier"],
            ["Beige classique", "#F5F5DC", "Très clair, légèrement vert"],
            ["Champagne / Amande", "#F7E7CE / #EFDECD", "Beige clair, doux et chaud"],
            ["Crème", "#FFFDD0", "Pâle et beurré"],
            ["Fauve", '#D2B48C', "Plus profond, brun clair"],
            ["Kaki / Sable", '#C3B091 / #C2B280', "Terreux et sourd"],
          ]}
        />
        <p className={p}>
          {"Chaque fond de couleur beige ici est une teinte unie. Pour un fond beige clair, choisissez Champagne ou Crème. Pour un fond beige esthétique, Amande et Fauve vont bien avec un texte brun foncé et des dessins au trait simples ; pour un mélange doux de couleurs, voyez le"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Fond esthétique"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Utilisations du fond beige uni"}>
        <ul className={ul}>
          <li>{"Lecture et écriture : un fond beige uni derrière un document peut sembler plus doux que le blanc éclatant."}</li>
          <li>{"Texte par-dessus : le noir, l’anthracite et le brun foncé se lisent bien ; le texte blanc est difficile à voir."}</li>
          <li>{"Base de design : le beige uni convient aux invitations, menus, citations et fonds d’écran minimalistes."}</li>
        </ul>
        <p className={p}>
          {"Besoin d’un neutre plus net ? Utilisez le "}<Link href="/backgrounds/white-background" className={link}>{"Fond blanc"}</Link>{", ou l’"}{' '}
          <Link href="/" className={link}>{"Écran blanc"}</Link> {"pour une lumière blanche intense."}</p>
      </Section>
    </div>
  )
}
