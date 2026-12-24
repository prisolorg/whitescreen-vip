import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Background (fr), translated from the English GreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond vert : affichez-le en plein écran ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Remplir l’écran de vert", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F (Échap pour quitter)"],
            ["Choisir une nuance de vert", "Choisissez-en une dans le menu Teinte, comme Émeraude, Vert clair ou Vert foncé"],
            ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez une taille"],
            ["Mettre une page web sur fond vert", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"L’aperçu, le téléchargement et le CSS utilisent la nuance choisie. Chaque PNG est un fond vert uni d’une seule couleur, sans filigrane ni inscription. C’est un vert décoratif et apaisant ; pour incruster un fond vidéo, utilisez plutôt le"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Fond d’écran vert"}</Link> {"."}</p>
      </Section>
      <Section wide id="images-heading" title={"Fond vert HD : téléchargez un PNG haute résolution"}>
        <p className={p}>{"Téléchargez gratuitement une image de fond vert HD dans l’une de ces tailles :"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) et 2K (2560 × 1440) pour les diapositives, les vidéos et la retouche photo."}</li>
          <li>{"4K (3840 × 2160) quand il vous faut un fond vert haute résolution pour des impressions ou des téléviseurs."}</li>
          <li>{"Téléphone (1080 × 2400) pour un fond d’écran vert ou un fond de story."}</li>
          <li>{"Une taille personnalisée jusqu’à 8192 × 8192 pour les bannières, bâches imprimées et miniatures."}</li>
        </ul>
        <p className={p}>{"Chaque fichier est un PNG sans perte : le vert reste net et uniforme quand vous travaillez par-dessus."}</p>
      </Section>
      <Section wide id="design-heading" title={"Idées de design de fond vert : looks stylés et élégants"}>
        <ul className={ul}>
          <li>{"Élégant : choisissez Vert chasseur ou Vert foncé et ajoutez un texte blanc ou doré pour des invitations et des diplômes."}</li>
          <li>{"Frais et naturel : choisissez Émeraude ou Vert prairie pour des affiches écologiques, santé ou jardin."}</li>
          <li>
            {"Fond vert stylé en dégradé : choisissez le style Forêt sur le"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Fond dégradé"}</Link>{", qui fond un bleu canard foncé dans un vert doux."}</li>
          <li>
            {"Vert mêlé à d’autres couleurs douces : le style Mélange menthe du"}{' '}
            <Link href="/backgrounds/pastel-background" className={link}>{"Fond pastel"}</Link> {"mélange menthe, lavande et pêche."}</li>
        </ul>
      </Section>
      <Section wide id="shades-heading" title={"Fond vert clair et autres nuances de fond vert"}>
        <Table
          caption={"Nuances de vert du menu Teinte"}
          head={["Teinte", "Hex", "Rendu"]}
          rows={[
            ["Vert (par défaut)", '#16A34A', "Vert feuille frais"],
            ["Vert clair", "#90EE90", "Fond vert clair et doux"],
            ["Pistache", '#93C572', "Vert pistache sourd"],
            ["Vert citron / Vert prairie", "#32CD32 / #4CBB17", "Vif et joyeux"],
            ["Émeraude / Menthe", "#50C878 / #3EB489", "Vert frais, légèrement bleuté"],
            ["Vert forêt / Vert chasseur / Vert foncé", '#228B22 / #355E3B / #006400', "Profond et calme"],
            ["Olive", '#808000', "Vert-jaune terreux"],
          ]}
        />
        <p className={p}>
          {"Pour un fond vert clair, choisissez Vert clair ; pour un fond vert pistache, choisissez Pistache. Utilisez un texte foncé sur les deux. Pour un rendu plus sombre, choisissez Vert foncé ou Vert chasseur avec un texte blanc."}</p>
      </Section>
      <Section wide id="white-heading" title={"Fond vert avec du blanc : looks vert et blanc"}>
        <p className={p}>
          {"Cette page crée un seul vert uni. Pour un fond vert et blanc, téléchargez un PNG vert et ajoutez un texte blanc, un cadre blanc ou des formes blanches dans votre éditeur, ou appuyez sur Copier le CSS et mettez un texte blanc sur votre page web. Pour un rendu surtout blanc avec une touche de vert, choisissez Vert clair, ou partez du"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Fond blanc"}</Link> {"et ajoutez du vert par-dessus."}</p>
      </Section>
    </div>
  )
}
