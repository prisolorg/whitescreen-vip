import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Blue Background (fr), translated from the English BlueBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlueBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond bleu : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de bleu", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F"],
            ["Choisir une nuance de bleu", "Choisissez-en une dans le menu Teinte, comme Bleu marine, Bleu roi ou Bleu ciel"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez une taille"],
            ["Mettre une page web sur fond bleu", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"L’aperçu, le téléchargement et le CSS utilisent la nuance choisie. Chaque PNG est un fond bleu uni d’une seule couleur, sans filigrane ni inscription."}</p>
      </Section>
      <Section wide id="images-heading" title={"Images de fond bleu : HD, 4K et format téléphone"}>
        <p className={p}>{"Enregistrez une image de fond bleu dans l’une de ces tailles :"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) et 2K (2560 × 1440) pour les diapositives, les vidéos et la plupart des écrans."}</li>
          <li>{"4K (3840 × 2160) pour les téléviseurs, le montage vidéo et les impressions haute résolution."}</li>
          <li>{"Téléphone (1080 × 2400) pour un fond bleu sur l’écran de verrouillage ou d’accueil."}</li>
          <li>{"Une taille personnalisée jusqu’à 8192 × 8192 pour les publications, bannières ou un fond en retouche photo."}</li>
        </ul>
      </Section>
      <Section wide id="design-heading" title={"Designs de fond bleu : nuances et dégradés"}>
        <Table
          caption={"Nuances de bleu du menu Teinte"}
          head={["Teinte", "Hex", "Rendu"]}
          rows={[
            ["Bleu (par défaut)", "#0066FF", "Vif et net"],
            ["Bleu pur", "#0000FF", "Le bleu le plus saturé qu’affiche un écran"],
            ["Bleu roi", '#4169E1', "Riche et chaleureux"],
            ["Bleu marine", '#000080', "Sombre et professionnel"],
            ["Bleu ciel", "#87CEEB", "Clair et apaisant"],
          ]}
        />
        <p className={p}>
          {"Vous voulez des fonds bleus à plusieurs couleurs ? Choisissez le style Océan ou Nuit sur le"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Fond dégradé"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
