import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Fausse mise à jour Windows 10 (français). Traduit du guide anglais, avec les recherches françaises :
 * fausse mise à jour Windows / faux écran de mise à jour → blague → Windows 11, XP et autres systèmes →
 * vraie mise à jour bloquée. Les boutons portent les noms de l'interface française de l'outil.
 */
export function FakeWindowsUpdateGuideFr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Fausse mise à jour Windows : cinq versions">
        <p className={p}>
          Choisissez le style dans Version de Windows, dans la carte des réglages. Chacun reproduit un vrai écran de mise à jour de son époque, et rien n’est téléchargé ni installé.
        </p>
        <ul className={ul}>
          <li>Windows 11 : anneau blanc qui tourne, « Mise à jour en cours » et le pourcentage dessous.</li>
          <li>Windows 10 : six points qui tournent et « N’éteignez pas votre PC. Cela peut prendre un certain temps. »</li>
          <li>Windows 7 : fond bleu, « Configuration des mises à jour Windows » et « N’éteignez pas votre ordinateur. »</li>
          <li>XP : l’écran bleu d’installation avec barre en blocs et messages d’installation.</li>
          <li>Démarrage XP : le logo sur fond noir avec trois blocs bleus qui défilent. Sans pourcentage, Pause arrête seulement les blocs.</li>
        </ul>
      </Section>

      <Section wide id="prank-heading" title="Blague de la fausse mise à jour Windows : comment la préparer">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Choisissez la version de Windows qui correspond à l’ordinateur.</li>
          <li>Réglez la durée et le pourcentage de départ, par exemple 60 min depuis 10 %, ou 10 min depuis 80 % pour une fin rapide.</li>
          <li>Cliquez sur Plein écran ou appuyez sur F. Le curseur disparaît quand la souris ne bouge plus.</li>
          <li>Éloignez-vous et laissez le pourcentage monter. Pour la chute, cliquez sur Déclencher la blague BSOD.</li>
          <li>Appuyez sur Échap pour révéler la blague. Rien n’est modifié sur l’ordinateur.</li>
        </ol>
        <Table
          caption="Réglages de la fausse mise à jour"
          head={['Réglage', 'Ce qu’il fait']}
          rows={[
            ['Version de Windows', '11, 10, 7, installation XP ou démarrage XP'],
            ['Durée de la mise à jour', 'De 5 à 120 minutes de 0 à 100 % ; 30 par défaut'],
            ['Commencer à', 'Le premier pourcentage, de 0 à 90 % ; 10 % par défaut'],
            ['Pause / Reprendre', 'Fige le pourcentage pour que la mise à jour semble bloquée'],
            ['Redémarrer', 'Repart de votre valeur de départ'],
            ['Déclencher la blague BSOD', 'Remplace la mise à jour par un écran bleu ; Rétablir la mise à jour la ramène'],
          ]}
        />
        <p className={p}>À 100 %, l’écran reste trois secondes puis recommence : la mise à jour ne se termine jamais.</p>
        <p className={p}>
          Vous voulez juste le plantage ? Utilisez le <Link href="/fake-blue-screen-of-death" className={link}>faux écran bleu de la mort</Link>,
          ou fissurez la vitre avec l&apos;<Link href="/broken-screen" className={link}>effet écran cassé</Link>.
        </p>
      </Section>

      <Section wide id="systems-heading" title="Fausse mise à jour Windows et autres systèmes">
        <Table
          caption="Faux écrans de mise à jour pour chaque système"
          head={['Système', 'Faux écran de mise à jour']}
          rows={[
            ['Windows 11, 10, 7, XP', 'Cette page : sélecteur de version de Windows'],
            ['Mac', <Link key="mac" href="/fake-mac-update" className={link}>Fausse mise à jour Mac</Link>],
            ['Chromebook', <Link key="cros" href="/fake-chrome-os-update" className={link}>Fausse mise à jour Chrome OS</Link>],
            ['Ubuntu / Linux', <Link key="ub" href="/fake-ubuntu-update" className={link}>Fausse mise à jour Ubuntu</Link>],
            ['Android', <Link key="and" href="/fake-android-update" className={link}>Fausse mise à jour Android</Link>],
          ]}
        />
      </Section>

      <Section wide id="real-heading" title="Fausse mise à jour Windows ou vraie mise à jour bloquée ?">
        <p className={p}>
          Si un vrai écran de mise à jour ou de chargement de Windows semble bloqué, cette page ne peut pas le réparer, mais ces étapes aident
          généralement :
        </p>
        <ul className={ul}>
          <li>Laissez-lui du temps. Les grosses mises à jour peuvent rester longtemps sur le même pourcentage.</li>
          <li>Surveillez l&apos;activité du disque. Un voyant de disque qui clignote signifie qu&apos;il travaille encore.</li>
          <li>En dernier recours seulement, maintenez le bouton d&apos;alimentation pour redémarrer. Windows annule généralement de lui-même une mise à jour ratée.</li>
        </ul>
      </Section>
    </div>
  )
}
