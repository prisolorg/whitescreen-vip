import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Purple Background (fr), translated from the English PurpleBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PurpleBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond violet : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de violet", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F (Échap pour quitter)"],
            ["Choisir une nuance de violet", "Choisissez-en une dans le menu Teinte, comme Violet vif, Pourpre royal ou Lavande"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez une taille"],
            ["Mettre une page web sur fond violet", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"L’aperçu, le téléchargement et le CSS suivent la nuance choisie. Chaque PNG est un fond violet uni d’une seule couleur, sans filigrane ni inscription. Le texte blanc se lit bien sur les nuances foncées ; utilisez un texte foncé sur Lilas, Mauve ou Lavande."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Nuances de fond violet : vif, clair et foncé"}>
        <Table
          caption={"Nuances de violet du menu Teinte"}
          head={["Teinte", "Hex", "Rendu"]}
          rows={[
            ["Violet (par défaut)", "#7C3AED", "Riche et lumineux"],
            ["Violet vif", "#8F00FF", "Éclatant, le violet le plus vif"],
            ["Pourpre royal", '#7851A9', "Sourd et classique"],
            ["Indigo", '#4B0082', "Très foncé, proche du bleu"],
            ["Prune / Aubergine", '#8E4585 / #614051', "Foncé et chaud"],
            ["Lilas / Mauve / Lavande", "#C8A2C8 / #E0B0FF / #E6E6FA", "Clair et doux"],
          ]}
        />
        <p className={p}>
          {"Vous voulez un fond violet vif ? Choisissez Violet vif. Pour un fond violet foncé, choisissez Indigo ou Aubergine ; pour un fond clair, Lavande."}</p>
      </Section>
      <Section wide id="design-heading" title={"Designs de fond violet stylés"}>
        <ul className={ul}>
          <li>{"Pour un fond violet stylé d’une seule couleur, choisissez Indigo ou Violet vif et ajoutez du texte ou des formes claires par-dessus."}</li>
          <li>
            {"Pour un violet qui se fond dans le rose, choisissez le style Brume violette sur le"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Fond dégradé"}</Link>{"."}</li>
          <li>
            {"Pour des lignes lumineuses sur du noir, choisissez Bleu et violet sur le"}{' '}
            <Link href="/backgrounds/neon-background" className={link}>{"Fond néon"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Images de fond violet HD, gratuites"}>
        <p className={p}>
          {"Chaque fond violet se télécharge gratuitement en PNG sans perte : 1080p HD, 2K, 4K, Téléphone (1080 × 2400) pour les fonds d’écran et stories, ou une taille personnalisée jusqu’à 8192 × 8192 pour les miniatures et bannières. Besoin d’une lumière violette plutôt que d’une image ? Utilisez l’"}{' '}
          <Link href="/purple-screen" className={link}>{"Écran Violet"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
