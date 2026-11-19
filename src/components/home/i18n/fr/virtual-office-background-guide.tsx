import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Office Background for Zoom (fr), translated from the English VirtualOfficeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function VirtualOfficeBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond de bureau pour Zoom : téléchargez-le et ajoutez-le"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Choisissez une couleur dans le menu Style, comme Ardoise, Bois chaud ou Studio marine."}</li>
          <li>{"Appuyez sur Télécharger le PNG et choisissez 1080p. Il correspond au format 16:9 de l’image d’une webcam."}</li>
          <li>{"Dans votre appli vidéo, ouvrez les réglages d’arrière-plan, ajoutez une image et sélectionnez le PNG."}</li>
        </ol>
        <p className={p}>
          {"Ce fond de bureau pour Zoom est un décor de studio épuré, pas la photo d’une pièce : un halo de lumière douce derrière votre tête qui s’assombrit vers les bords. Sans étagères, plantes ni fenêtres, l’arrière-plan virtuel n’a rien à découper autour de vos cheveux et de vos épaules : le rendu reste net en visio."}</p>
      </Section>
      <Section wide id="virtual-heading" title={"Fond de bureau virtuel pour Zoom, Teams et Meet"}>
        <p className={p}>
          {"Le même PNG sert de fond de bureau virtuel dans toutes les applis qui permettent d’importer votre propre image, dont Teams et Google Meet. Pour les contours les plus nets, asseyez-vous devant un mur uni avec de la lumière sur le visage ; un"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Fond d’écran vert"}</Link> {"derrière vous donne le détourage le plus précis."}</p>
      </Section>
      <Section wide id="professional-heading" title={"Fond de bureau professionnel pour les réunions Zoom"}>
        <Table
          caption={"Styles du menu Style"}
          head={["Style", "Rendu", "Idéal pour"]}
          rows={[
            ["Ardoise (par défaut)", "Gris anthracite, centre doux", "Réunions formelles, entretiens"],
            ["Gris doux", "Gris clair", "Appels lumineux et conviviaux"],
            ["Bois chaud", "Brun chaud, comme une pièce lambrissée", "Appels clients, bureau chaleureux"],
            ["Studio marine", "Bleu profond", "Réunions d’entreprise et de finance"],
            ["Vert forêt", "Vert sourd", "Appels d’équipe calmes"],
            ["Prune", "Violet sourd", "Travail créatif"],
          ]}
        />
        <ul className={ul}>
          <li>{"Pour un entretien d’embauche ou un fond formel, Ardoise ou Studio marine font le plus sérieux."}</li>
          <li>{"Portez une couleur différente du fond pour que le contour autour de vous reste net."}</li>
        </ul>
      </Section>
      <Section wide id="home-heading" title={"Fond de bureau à domicile pour Zoom"}>
        <p className={p}>
          {"Vous télétravaillez ? Ce fond de bureau pour Zoom cache le linge, la cuisine et le couloir derrière vous. La lumière fait la plus grande différence sur le réalisme : placez une lampe ou une fenêtre devant vous, ou utilisez la"}{' '}
          <Link href="/zoom-lighting" className={link}>{"Lumière pour Visioconférence"}</Link> {"sur un second écran pour éclairer votre visage."}</p>
      </Section>
      <Section wide id="free-heading" title={"Fond de bureau HD gratuit pour Zoom"}>
        <p className={p}>
          {"Chaque style se télécharge gratuitement en PNG sans perte, sans inscription ni filigrane : 1080p HD, 2K, 4K ou une taille personnalisée jusqu’à 8192 × 8192. Appuyez sur Copier le CSS pour utiliser le même décor de bureau sur une page web."}</p>
      </Section>
    </div>
  )
}
