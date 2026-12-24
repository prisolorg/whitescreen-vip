import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Red Background (fr), translated from the English RedBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function RedBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond rouge : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de rouge", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F"],
            ["Choisir une nuance de rouge", "Choisissez-en une dans le menu Teinte, comme Cramoisi, Écarlate ou Bordeaux"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez une taille"],
            ["Mettre une page web sur fond rouge", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"L’aperçu, le téléchargement et le CSS utilisent la nuance choisie. Chaque PNG de fond rouge est uni, sans filigrane ni inscription."}</p>
      </Section>
      <Section wide id="images-heading" title={"Images de fond rouge : HD, 4K et format téléphone"}>
        <p className={p}>{"Enregistrez des fonds rouges dans l’une de ces tailles :"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) et 2K (2560 × 1440) pour les diapositives, les vidéos et la plupart des écrans."}</li>
          <li>{"4K (3840 × 2160) pour les téléviseurs et le montage vidéo."}</li>
          <li>{"Téléphone (1080 × 2400) pour un fond d’écran de verrouillage ou d’accueil."}</li>
          <li>{"Une taille personnalisée jusqu’à 8192 × 8192 pour les publications, bannières ou un fond photo."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Joli fond rouge : des nuances de l’écarlate au bordeaux"}>
        <Table
          caption={"Nuances de rouge du menu Teinte"}
          head={["Teinte", "Hex", "Rendu"]}
          rows={[
            ["Rouge (par défaut)", "#DC2626", "Franc et net"],
            ["Rouge pur", "#FF0000", "Le rouge le plus vif qu’affiche un écran"],
            ["Écarlate", "#FF2400", "Vif, légèrement orangé"],
            ["Cramoisi", "#DC143C", "Riche, légèrement rosé"],
            ["Bordeaux", '#800020', "Sombre et profond"],
          ]}
        />
        <p className={p}>
          {"Vous voulez un fond rouge qui se fond dans l’orange et l’or ? Choisissez le style Feu sur le"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Fond dégradé"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
