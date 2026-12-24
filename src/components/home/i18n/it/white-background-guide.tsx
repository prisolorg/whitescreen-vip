import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * White Background (it), translated from the English WhiteBackgroundGuide: same sections, ids, tables and links.
 * Target keyword: sfondo bianco. Button and menu names match the it interface.
 */
export function WhiteBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo bianco: mostralo a schermo intero o scaricalo"}>
        <p className={p}>{"Questa pagina ti dà uno sfondo bianco semplice in due modi: dal vivo sullo schermo o come file immagine. Entrambi sono #FFFFFF puro, senza nulla sopra."}</p>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[["Riempire lo schermo di bianco", "Premi Schermo intero, tocca due volte l’anteprima o premi F"], ["Scegliere una tonalità di bianco", "Scegline una nel menu Tonalità, come Avorio o Crema (Bianco puro è predefinito)"], ["Uscire dallo schermo intero", "Premi Esc o la X nell’angolo"], ["Salvarlo come immagine", "Premi Scarica PNG, poi scegli una dimensione"], ["Usare il bianco in una pagina web o app", "Premi Copia CSS per copiare background: #FFFFFF;"]]}
        />
        <p className={p}>{"Niente da installare e nessuna registrazione. Salva la pagina tra i preferiti e avrai uno sfondo bianco a un tocco su qualsiasi telefono, tablet, portatile o browser della TV."}</p>
      </Section>

      <Section wide id="screen-heading" title={"Sfondo bianco o schermo bianco: quale ti serve?"}>
        <p className={p}>{"Entrambi mostrano lo stesso bianco puro. La differenza sta nei comandi:"}</p>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Questa pagina:"}</strong> {"una vista a schermo intero più download PNG e codice CSS, per immagini, sfondi e grafiche."}
          </li>
          <li>
            <strong className="text-foreground"><Link href="/" className={link}>{"Schermo bianco"}</Link>:</strong> {"uno schermo bianco con luminosità, calore e opzione per tenere acceso lo schermo, per fare luce, ricalcare e controllare il display."}
          </li>
        </ul>
        <p className={p}>{"Vuoi mostrare un’immagine bianca, non salvarla? Usa lo schermo bianco, che tiene acceso il display."}</p>
      </Section>

      <Section wide id="pure-heading" title={"Sfondo bianco pieno: #FFFFFF puro e luminoso"}>
        <p className={p}>{"Uno sfondo bianco pieno copre ogni pixel da bordo a bordo, senza barre del browser una volta a schermo intero. Il colore è bianco puro, il valore più luminoso che un display può mostrare:"}</p>
        <Table
          caption={"Codici colore del bianco puro"}
          head={["Formato", "Valore"]}
          rows={[
            ['HEX', '#FFFFFF'],
            ['RGB', 'rgb(255, 255, 255)'],
            ['HSL', 'hsl(0, 0%, 100%)'],
          ]}
        />
        <p className={p}>{"Per far apparire uno sfondo bianco puro il più luminoso possibile:"}</p>
        <ul className={ul}>
          <li>{"Porta la luminosità dello schermo al massimo."}</li>
          <li>{"Disattiva la modalità notte e i filtri luce blu, che rendono il bianco giallastro."}</li>
          <li>{"Passa a schermo intero così nessun menu o scheda interrompe lo sfondo bianco."}</li>
        </ul>
      </Section>

      <Section wide id="images-heading" title={"Immagini di sfondo bianco: HD, 4K e formato telefono"}>
        <p className={p}>{"Ogni download è un PNG senza perdita, quindi l’immagine di sfondo bianco non ha rumore di compressione né bordi grigiastri."}</p>
        <Table
          caption={"Dimensioni immagine"}
          head={["Dimensione", "Pixel", "Ideale per"]}
          rows={[["1080p HD", "1920 × 1080", "Presentazioni, video e la maggior parte dei monitor"], ["2K", "2560 × 1440", "Portatili e monitor da gaming"], ["4K", "3840 × 2160", "TV e monitor 4K e montaggio video"], ["Telefono", "1080 × 2400", "Uno sfondo bianco per la schermata di blocco o la home"], ["Dimensione personalizzata", "Fino a 8192 × 8192", "Post quadrati, storie o qualsiasi misura esatta"]]}
        />
      </Section>
    </div>
  )
}
