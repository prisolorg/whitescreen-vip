import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Orange Background (fr), translated from the English OrangeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function OrangeBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond orange : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran d’orange", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F"],
            ["Choisir une nuance d’orange", "Choisissez-en une dans le menu Teinte, comme Mandarine ou Orange brûlé"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez une taille"],
            ["Utiliser de l’orange dans une page web ou une appli", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"L’aperçu, le téléchargement et le CSS utilisent la nuance choisie. Chaque PNG de fond orange est uni, sans filigrane ni inscription."}</p>
      </Section>
      <Section wide id="images-heading" title={"Images de fond orange : HD, 4K et format téléphone"}>
        <p className={p}>{"Enregistrez des fonds orange dans l’une de ces tailles :"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) et 2K (2560 × 1440) pour les diapositives, les vidéos et la plupart des écrans."}</li>
          <li>{"4K (3840 × 2160) pour les téléviseurs et le montage vidéo."}</li>
          <li>{"Téléphone (1080 × 2400) pour un fond d’écran de verrouillage ou d’accueil."}</li>
          <li>{"Une taille personnalisée jusqu’à 8192 × 8192 pour les publications, stories ou bannières."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Joli fond orange : des nuances de la pêche à l’orange brûlé"}>
        <Table
          caption={"Nuances d’orange du menu Teinte"}
          head={["Teinte", "Hex", "Rendu"]}
          rows={[
            ["Orange (par défaut)", "#FF7A00", "Vif et franc"],
            ["Mandarine", '#F28500', "Chaud, légèrement doré"],
            ["Corail", "#FF7F50", "Doux et rosé"],
            ["Orange brûlé", "#CC5500", "Profond et terreux"],
            ["Pêche", "#FFE5B4", "Pâle et apaisant"],
          ]}
        />
        <p className={p}>
          {"Vous voulez un fond orange qui se fond dans le rouge et l’or ? Choisissez le style Feu sur le"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Fond dégradé"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
