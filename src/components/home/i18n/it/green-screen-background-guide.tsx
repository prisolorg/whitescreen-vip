import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Screen Background (it), translated from the English GreenScreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenScreenBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo green screen: mostralo o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Trasformare uno schermo in un green screen", "Premi Schermo intero, tocca due volte l’anteprima o premi F (Esc per uscire)"],
            ["Scegliere il verde", "Scegli Verde digitale (#00FF00) o Verde chroma (#00B140) dal menu Tonalità"],
            ["Un’immagine verde per il montaggio video", "Premi Scarica PNG: 1080p, 2K, 4K, Telefono (1080 × 2400) o una dimensione personalizzata"],
            ["Una pagina web o un overlay verde", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Uno sfondo green screen, detto anche fondo verde o sfondo chroma key, è un verde uniforme che i programmi video sanno individuare e sostituire. Il Verde digitale è il più luminoso e funziona meglio su schermo e nel montaggio; il Verde chroma è il verde più scuro dei teli e delle vernici da studio. Il download è un PNG gratis e senza perdita del verde esatto, senza filigrana."}</p>
      </Section>
      <Section wide id="backgrounds-heading" title={"Sfondi da mettere dietro di te con un green screen"}>
        <p className={p}>
          {"Una volta rimosso lo sfondo green screen, ti serve un’immagine da mostrare al suo posto. Ogni immagine della"}{' '}
          <Link href="/backgrounds" className={link}>{"Libreria di sfondi"}</Link> {"si scarica gratis come PNG da mettere dietro di te:"}</p>
        <ul className={ul}>
          <li>
            {"Sfondo green screen da ufficio: lo "}<Link href="/backgrounds/virtual-office" className={link}>{"Sfondo ufficio per Zoom"}</Link>{", in ardesia, legno caldo o blu navy."}</li>
          <li>
            {"Sfondi green screen d’effetto: il bagliore dello "}<Link href="/backgrounds/neon-background" className={link}>{"Sfondo neon"}</Link> {"o una sfumatura vivace."}</li>
          <li>{"Semplice e pulito: qualsiasi colore unito, come bianco, beige o grigio scuro."}</li>
        </ul>
        <p className={p}>
          {"Nella tua app video o di streaming, attiva l’opzione green screen o chroma key, scegli il verde e poi l’immagine."}{' '}
          <Link href="/glossary/chroma-key" className={link}>{"Chroma key"}</Link> {"spiega come funziona la rimozione del colore."}</p>
      </Section>
      <Section wide id="backdrop-heading" title={"Usare una TV o un monitor come sfondo green screen"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Metti una TV, un monitor o un tablet dietro un piccolo prodotto o dietro testa e spalle."}</li>
          <li>{"Apri questa pagina e mostra lo sfondo green screen a schermo intero in Verde digitale."}</li>
          <li>{"Illumina il soggetto da davanti e allontanalo un po’ dallo schermo, così la luce verde non si riflette su di lui."}</li>
          <li>{"Evita vestiti e accessori verdi; altrimenti usa lo "}<Link href="/blue-screen" className={link}>{"Schermo Blu"}</Link> {"al suo posto."}</li>
        </ol>
        <p className={p}>
          {"Un green screen grande quanto uno schermo va bene per primi piani, foto di prodotti e inquadrature da webcam; per una ripresa a figura intera serve comunque un telo grande o una parete."}</p>
      </Section>
    </div>
  )
}
