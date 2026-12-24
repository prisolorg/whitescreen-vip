import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pink Background (fr), translated from the English PinkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PinkBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond rose : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de rose", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F"],
            ["Choisir une nuance de rose", "Choisissez-en une dans le menu Teinte, comme Rose vif, Rose bébé ou Rose pastel"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez une taille"],
            ["Mettre une page web sur fond rose", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"L’aperçu, le téléchargement et le CSS utilisent la nuance choisie. Chaque PNG est un fond rose uni d’une seule couleur, sans filigrane ni inscription."}</p>
      </Section>
      <Section wide id="wallpaper-heading" title={"Fond rose en fond d’écran pour téléphone et ordinateur"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Choisissez votre nuance dans le menu Teinte."}</li>
          <li>{"Appuyez sur Télécharger le PNG et choisissez Téléphone (1080 × 2400), ou 1080p ou 4K pour un ordinateur."}</li>
          <li>{"Définissez-le comme fond d’écran rose dans les réglages d’affichage ou de fond d’écran de votre appareil."}</li>
        </ol>
      </Section>
      <Section wide id="shades-heading" title={"Nuances de fond rose : vif, bébé et clair"}>
        <Table
          caption={"Nuances de rose du menu Teinte"}
          head={["Teinte", "Hex", "Rendu"]}
          rows={[
            ["Rose (par défaut)", '#F472B6', "Vif et chaleureux"],
            ["Rose vif", "#FF69B4", "Audacieux et ludique"],
            ["Rose profond", "#FF1493", "Éclatant, proche du magenta"],
            ["Rose bébé", '#F4C2C2', "Doux et délicat"],
            ["Rose pastel", "#FFD1DC", "Pâle et apaisant"],
          ]}
        />
        <p className={p}>
          {"Pour une page encore plus pâle, le "}<Link href="/backgrounds/light-pink-background" className={link}>{"fond rose clair"}</Link>{' '}
          {"a sa propre série de nuances douces."}</p>
      </Section>
      <Section wide id="aesthetic-heading" title={"Fond rose esthétique : des looks mignons et doux"}>
        <ul className={ul}>
          <li>{"Pour un fond rose esthétique et mignon d’une seule couleur, choisissez Rose bébé, Rose pastel ou Rose poudré."}</li>
          <li>
            {"Pour un rose qui se fond dans la pêche ou la lavande, choisissez le style Barbe à papa ou Rêve de pêche sur le"}{' '}
            <Link href="/backgrounds/aesthetic-background" className={link}>{"Fond esthétique"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Images et designs de fond rose en HD"}>
        <p className={p}>
          {"Tous les fonds roses se téléchargent en PNG sans perte, nets à toutes les tailles : 1080p HD, 2K, 4K, Téléphone ou une taille personnalisée jusqu’à 8192 × 8192 pour les stories, bannières et diapositives. Ajoutez votre propre texte ou des formes dans n’importe quelle appli de design."}</p>
      </Section>
    </div>
  )
}
