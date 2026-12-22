import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Aggiornamento falso Windows 10 (italiano). Tradotto dalla guida inglese, con termini di ricerca italiani:
 * finto aggiornamento Windows / schermata aggiornamento Windows finta → scherzo dell'aggiornamento →
 * altri sistemi → aggiornamento vero bloccato. I pulsanti hanno i nomi dell'interfaccia italiana dello strumento.
 */
export function FakeWindowsUpdateGuideIt() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Aggiornamento falso Windows: cinque versioni">
        <p className={p}>
          Scegli lo stile in Versione di Windows, nella scheda delle impostazioni. Ognuno riproduce una vera schermata di aggiornamento della sua epoca, e non si scarica né si installa nulla.
        </p>
        <ul className={ul}>
          <li>Windows 11: anello bianco che gira, «Aggiornamenti in corso» e la percentuale sotto.</li>
          <li>Windows 10: sei puntini che girano e «Non spegnere il PC. L’operazione potrebbe richiedere del tempo.»</li>
          <li>Windows 7: sfondo blu, «Configurazione degli aggiornamenti di Windows» e «Non spegnere il computer.»</li>
          <li>XP: la schermata blu di installazione con barra a blocchi e messaggi di setup.</li>
          <li>Avvio XP: il logo su nero con tre blocchetti blu che scorrono. Senza percentuale, Pausa ferma solo i blocchetti.</li>
        </ul>
      </Section>

      <Section wide id="prank-heading" title="Scherzo con l’aggiornamento falso di Windows: come prepararlo">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Scegli la versione di Windows uguale a quella del computer.</li>
          <li>Imposta durata e percentuale di partenza, per esempio 60 min dal 10%, o 10 min dall’80% per un finale rapido.</li>
          <li>Fai clic su Schermo intero o premi F. Il cursore sparisce quando il mouse è fermo.</li>
          <li>Allontanati e lascia salire la percentuale. Per il colpo di scena, fai clic su Avvia scherzo BSOD.</li>
          <li>Premi Esc per svelare lo scherzo. Sul computer non cambia nulla.</li>
        </ol>
        <Table
          caption="Impostazioni dell’aggiornamento falso"
          head={['Impostazione', 'Cosa fa']}
          rows={[
            ['Versione di Windows', '11, 10, 7, installazione XP o avvio XP'],
            ['Durata dell’aggiornamento', 'Da 5 a 120 minuti da 0 a 100%; predefinito 30'],
            ['Inizia da', 'La prima percentuale, da 0 a 90%; predefinito 10%'],
            ['Pausa / Riprendi', 'Blocca la percentuale, così sembra bloccato'],
            ['Riavvia', 'Riparte dal tuo valore di partenza'],
            ['Avvia scherzo BSOD', 'Sostituisce l’aggiornamento con una schermata blu; Ripristina aggiornamento lo riporta'],
          ]}
        />
        <p className={p}>Al 100% la schermata resta ferma tre secondi e poi ricomincia, quindi l’aggiornamento non finisce mai.</p>
        <p className={p}>
          Vuoi solo il crash? Usa la <Link href="/fake-blue-screen-of-death" className={link}>finta schermata blu della morte</Link>, oppure
          rompi il vetro con l’<Link href="/broken-screen" className={link}>effetto schermo rotto</Link>.
        </p>
      </Section>

      <Section wide id="systems-heading" title="Aggiornamento falso Windows e altri sistemi">
        <Table
          caption="Finte schermate di aggiornamento per ogni sistema"
          head={['Sistema', 'Finta schermata di aggiornamento']}
          rows={[
            ['Windows 11, 10, 7, XP', 'Questa pagina: selettore della versione di Windows'],
            ['Mac', <Link key="mac" href="/fake-mac-update" className={link}>Aggiornamento falso Mac</Link>],
            ['Chromebook', <Link key="cros" href="/fake-chrome-os-update" className={link}>Aggiornamento falso Chrome OS</Link>],
            ['Ubuntu / Linux', <Link key="ub" href="/fake-ubuntu-update" className={link}>Aggiornamento falso Ubuntu</Link>],
            ['Android', <Link key="and" href="/fake-android-update" className={link}>Aggiornamento falso Android</Link>],
          ]}
        />
      </Section>

      <Section wide id="real-heading" title="Aggiornamento falso di Windows o uno vero bloccato?">
        <p className={p}>
          Se una vera schermata di aggiornamento o di caricamento di Windows sembra bloccata, questa pagina non può risolverlo, ma di solito
          questi passaggi aiutano:
        </p>
        <ul className={ul}>
          <li>Dai tempo al sistema. Gli aggiornamenti grandi possono restare a lungo sulla stessa percentuale.</li>
          <li>Controlla l’attività del disco. Una spia del disco che lampeggia significa che sta ancora lavorando.</li>
          <li>Solo come ultima risorsa, tieni premuto il pulsante di accensione per riavviare. Di solito Windows annulla da solo un aggiornamento non riuscito.</li>
        </ul>
      </Section>
    </div>
  )
}
