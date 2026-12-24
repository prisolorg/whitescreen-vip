import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * White Background (fr), translated from the English WhiteBackgroundGuide: same sections, ids, tables and links.
 * Target keyword: fond blanc. Button and menu names match the fr interface.
 */
export function WhiteBackgroundGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fond blanc : affichez-le en plein écran ou téléchargez-le"}>
        <p className={p}>{"Cette page vous donne un fond blanc uni de deux façons : en direct sur votre écran ou en fichier image. Les deux sont du #FFFFFF pur, sans rien par-dessus."}</p>
        <Table
          caption={"Comment utiliser cette page"}
          head={["Vous voulez", "Faites ceci"]}
          rows={[["Remplir l’écran de blanc", "Appuyez sur Plein écran, touchez deux fois l’aperçu ou appuyez sur F"], ["Choisir une nuance de blanc", "Choisissez-en une dans le menu Teinte, comme Ivoire ou Crème (Blanc pur par défaut)"], ["Quitter le plein écran", "Appuyez sur Échap ou sur le X dans le coin"], ["L’enregistrer en image", "Appuyez sur Télécharger le PNG, puis choisissez une taille"], ["Utiliser du blanc dans une page web ou une appli", "Appuyez sur Copier le CSS pour copier background: #FFFFFF;"]]}
        />
        <p className={p}>{"Rien à installer, aucune inscription. Ajoutez la page à vos favoris et un fond blanc est à portée de doigt sur n’importe quel téléphone, tablette, ordinateur ou navigateur de TV."}</p>
      </Section>

      <Section wide id="screen-heading" title={"Fond blanc ou écran blanc : lequel vous faut-il ?"}>
        <p className={p}>{"Les deux affichent le même blanc pur. La différence tient aux réglages :"}</p>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Cette page :"}</strong> {"un affichage plein écran, plus un téléchargement PNG et du code CSS, pour les images, fonds d’écran et créations."}
          </li>
          <li>
            <strong className="text-foreground"><Link href="/" className={link}>{"Écran blanc"}</Link>:</strong> {"un écran blanc avec réglage de luminosité et de chaleur et maintien de l’écran allumé, pour éclairer, décalquer et tester un écran."}
          </li>
        </ul>
        <p className={p}>{"Vous voulez afficher une image blanche, pas l’enregistrer ? Utilisez l’écran blanc, qui garde votre écran allumé."}</p>
      </Section>

      <Section wide id="pure-heading" title={"Fond blanc intégral : #FFFFFF pur et lumineux"}>
        <p className={p}>{"Un fond blanc intégral couvre chaque pixel d’un bord à l’autre, sans barres du navigateur une fois en plein écran. La couleur est le blanc pur, la valeur la plus lumineuse qu’un écran puisse afficher :"}</p>
        <Table
          caption={"Codes couleur du blanc pur"}
          head={["Format", "Valeur"]}
          rows={[
            ['HEX', '#FFFFFF'],
            ['RGB', 'rgb(255, 255, 255)'],
            ['HSL', 'hsl(0, 0%, 100%)'],
          ]}
        />
        <p className={p}>{"Pour qu’un fond blanc pur paraisse le plus lumineux possible :"}</p>
        <ul className={ul}>
          <li>{"Réglez la luminosité de l’écran au maximum."}</li>
          <li>{"Désactivez le mode nuit et les filtres de lumière bleue, qui teintent le blanc en jaune."}</li>
          <li>{"Passez en plein écran pour qu’aucun menu ni onglet ne coupe le fond blanc."}</li>
        </ul>
      </Section>

      <Section wide id="images-heading" title={"Images de fond blanc : HD, 4K et format téléphone"}>
        <p className={p}>{"Chaque téléchargement est un PNG sans perte : l’image de fond blanc n’a ni bruit de compression ni bords grisâtres."}</p>
        <Table
          caption={"Tailles d’image"}
          head={["Taille", "Pixels", "Idéal pour"]}
          rows={[["1080p HD", "1920 × 1080", "Diapositives, vidéos et la plupart des écrans"], ["2K", "2560 × 1440", "Ordinateurs portables et écrans gaming"], ["4K", "3840 × 2160", "Téléviseurs et écrans 4K, montage vidéo"], ["Téléphone", "1080 × 2400", "Un fond d’écran blanc pour l’écran de verrouillage ou d’accueil"], ["Taille personnalisée", "Jusqu’à 8192 × 8192", "Publications carrées, stories ou toute taille exacte"]]}
        />
      </Section>
    </div>
  )
}
