import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Screen Background (fr), translated from the English GreenScreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenScreenBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond d’écran vert : affichez-le ou téléchargez-le"}>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[
            ["Transformer un écran en fond vert", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F (Échap pour quitter)"],
            ["Choisir le vert", "Choisissez Vert numérique (#00FF00) ou Vert chroma (#00B140) dans le menu Teinte"],
            ["Une image verte pour le montage vidéo", "Appuyez sur Télécharger le PNG : 1080p, 2K, 4K, Téléphone (1080 × 2400) ou une taille personnalisée"],
            ["Une page web ou une incrustation verte", "Appuyez sur Copier le CSS"],
          ]}
        />
        <p className={p}>
          {"Un fond d’écran vert, aussi appelé fond vert ou fond chroma key, est un vert uniforme que les logiciels vidéo savent repérer et remplacer. Le Vert numérique est le plus lumineux et fonctionne le mieux à l’écran et au montage ; le Vert chroma est le vert plus foncé des toiles et peintures de studio. Le téléchargement est un PNG gratuit et sans perte du vert exact, sans filigrane."}</p>
      </Section>
      <Section wide id="backgrounds-heading" title={"Fonds à placer derrière vous avec un fond vert"}>
        <p className={p}>
          {"Une fois le fond d’écran vert incrusté, il vous faut une image à afficher à sa place. Chaque image de la"}{' '}
          <Link href="/backgrounds" className={link}>{"Bibliothèque de fonds"}</Link> {"se télécharge gratuitement en PNG à placer derrière vous :"}</p>
        <ul className={ul}>
          <li>
            {"Fond vert de bureau : le "}<Link href="/backgrounds/virtual-office" className={link}>{"Fond de bureau pour Zoom"}</Link>{", en ardoise, bois chaud ou bleu marine."}</li>
          <li>
            {"Fonds verts stylés : la lueur du "}<Link href="/backgrounds/neon-background" className={link}>{"Fond néon"}</Link> {"ou un dégradé vif."}</li>
          <li>{"Simple et épuré : n’importe quelle couleur unie, comme le blanc, le beige ou le gris foncé."}</li>
        </ul>
        <p className={p}>
          {"Dans votre appli vidéo ou de streaming, activez l’option fond vert ou chroma key, choisissez le vert puis l’image."}{' '}
          <Link href="/glossary/chroma-key" className={link}>{"Chroma key"}</Link> {"explique le fonctionnement de l’incrustation."}</p>
      </Section>
      <Section wide id="backdrop-heading" title={"Utiliser un téléviseur ou un écran comme fond d’écran vert"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Placez un téléviseur, un écran ou une tablette derrière un petit produit ou derrière votre tête et vos épaules."}</li>
          <li>{"Ouvrez cette page dessus et affichez le fond d’écran vert en plein écran en Vert numérique."}</li>
          <li>{"Éclairez le sujet par l’avant et éloignez-le un peu de l’écran pour que la lumière verte ne déborde pas sur lui."}</li>
          <li>{"Évitez les vêtements et accessoires verts ; sinon, utilisez l’ "}<Link href="/blue-screen" className={link}>{"Écran Bleu"}</Link> {"à la place."}</li>
        </ol>
        <p className={p}>
          {"Un fond vert de la taille d’un écran convient aux gros plans, photos de produits et au cadrage webcam ; pour un plan en pied, il vous faut toujours une grande toile ou un mur."}</p>
      </Section>
    </div>
  )
}
