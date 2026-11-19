import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Aesthetic Background (it), translated from the English AestheticBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function AestheticBackgroundGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sfondo estetico: mostralo a schermo intero o scaricalo"}>
        <Table
          caption={"Come usare questa pagina"}
          head={["Vuoi", "Fai così"]}
          rows={[
            ["Riempirne lo schermo", "Premi Schermo intero, tocca due volte l’anteprima o premi F (Esc per uscire)"],
            ["Scegliere un’atmosfera di colore", "Scegline una dal menu Stile, come Foschia lavanda o Calma salvia"],
            ["Salvarlo come immagine", "Premi Scarica PNG: 1080p, 2K, 4K, Telefono (1080 × 2400) o una dimensione personalizzata"],
            ["Usarlo in una pagina web", "Premi Copia CSS"],
          ]}
        />
        <p className={p}>
          {"Uno sfondo estetico è un’immagine morbida e tranquilla, con colori delicati e senza dettagli affollati, così tutto ciò che ci metti sopra risalta. Ognuno qui è una fusione diagonale morbida di tre colori chiari. Anteprima, download e CSS seguono lo stile scelto, e ogni sfondo estetico è un PNG gratis e senza perdita, senza filigrana."}</p>
      </Section>
      <Section wide id="design-heading" title={"Idee di design per sfondo estetico"}>
        <Table
          caption={"Stili nel menu Stile"}
          head={["Stile", "Colori", "Ideale per"]}
          rows={[
            ["Sogno di pesca (predefinito)", "Pesca, rosa, blu pervinca", "Sfondi del telefono, storie"],
            ["Foschia lavanda", "Lavanda, lilla, celeste", "Design sognanti e tranquilli"],
            ["Zucchero filato", "Rosa, rosa cipria, azzurro baby", "Post carini e giocosi"],
            ["Tramonto rosato", "Pesca, orchidea chiara, rosa", "Look caldi e romantici"],
            ["Calma salvia", "Salvia, verde tenue, menta", "Design minimal e naturali"],
            ["Rosa vintage", "Rosa antico, rosa cipria, tortora", "Moodboard retrò e smorzate"],
          ]}
        />
        <ul className={ul}>
          <li>{"Usa un testo grigio scuro, blu navy o prugna intenso su uno sfondo estetico. Il testo bianco è difficile da leggere su questi colori chiari."}</li>
          <li>{"Lascia spazio attorno alle parole; è la sfumatura uniforme a rendere piacevole un design di sfondo estetico."}</li>
          <li>
            {"Per colori più pallidi, prova lo "}<Link href="/backgrounds/pastel-background" className={link}>{"Sfondo pastello"}</Link>{"; per colori più vivaci, lo "}<Link href="/backgrounds/gradient-background" className={link}>{"Sfondo sfumato"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="uses-heading" title={"Sfondo estetico per telefono, sito web o portfolio"}>
        <p className={p}>
          {"Per lo schermo verticale di un telefono, scarica lo sfondo estetico nel formato Telefono. Per un sito web, Copia CSS ti dà la sfumatura come codice. Per la copertina di un portfolio o una slide, scarica in 1080p o 4K e metti il PNG dietro il testo."}</p>
      </Section>
    </div>
  )
}
