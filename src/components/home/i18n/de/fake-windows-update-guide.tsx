import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Windows 10 Update Simulation (Deutsch). Diese Seite trägt „Fake Windows Update“ / „Windows Update Prank“.
 * Übersetzt aus dem englischen Leitfaden: Funktionsweise → Streich einrichten → andere Systeme → echtes Update hängt.
 * Schaltflächen und Bildschirmtexte heißen so wie in der deutschen Oberfläche des Tools.
 */
export function FakeWindowsUpdateGuideDe() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Windows Update Simulation: fünf Versionen">
        <p className={p}>
          Wähle den Look unter Windows-Version in der Einstellungskarte. Jeder bildet einen echten Update-Bildschirm seiner Zeit nach, und nichts wird heruntergeladen oder installiert.
        </p>
        <ul className={ul}>
          <li>Windows 11: weißer Ring, „Updates werden bearbeitet“ und der Prozentwert darunter.</li>
          <li>Windows 10: sechs kreisende Punkte und „Schalten Sie den PC nicht aus. Dies kann eine Weile dauern.“</li>
          <li>Windows 7: blauer Hintergrund, „Windows-Updates werden konfiguriert“ und „Schalten Sie den Computer nicht aus.“</li>
          <li>XP: der blaue Setup-Bildschirm mit Blockbalken und Installationsmeldungen.</li>
          <li>XP-Start: das Logo auf Schwarz mit drei wandernden blauen Blöcken. Ohne Prozentwert, daher stoppt Pause nur die Blöcke.</li>
        </ul>
      </Section>

      <Section wide id="prank-heading" title="Windows-Update-Streich mit der Windows Update Simulation">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Wähle die Windows-Version, die zum Computer passt.</li>
          <li>Stelle Update-Dauer und Start bei ein, zum Beispiel 60 Min. ab 10 % oder 10 Min. ab 80 % für ein schnelles Ende.</li>
          <li>Klicke auf Vollbild oder drücke F. Der Mauszeiger verschwindet, wenn die Maus stillsteht.</li>
          <li>Geh weg und lass den Prozentwert steigen. Für die Wendung klickst du auf BSOD-Streich auslösen.</li>
          <li>Drücke Esc, um aufzulösen. Am Computer ändert sich nichts.</li>
        </ol>
        <Table
          caption="Einstellungen der Update-Simulation"
          head={['Einstellung', 'Was sie tut']}
          rows={[
            ['Windows-Version', '11, 10, 7, XP-Setup oder XP-Start'],
            ['Update-Dauer', '5 bis 120 Minuten von 0 bis 100 %; Standard 30'],
            ['Start bei', 'Der erste Prozentwert, 0 bis 90 %; Standard 10 %'],
            ['Pause / Fortsetzen', 'Hält den Prozentwert an, das Update wirkt hängen geblieben'],
            ['Neu starten', 'Beginnt wieder bei deinem Start-bei-Wert'],
            ['BSOD-Streich auslösen', 'Tauscht das Update gegen einen Bluescreen; Update wiederherstellen holt es zurück'],
          ]}
        />
        <p className={p}>Bei 100 % bleibt der Bildschirm drei Sekunden stehen und beginnt dann von vorn, das Update wird also nie fertig.</p>
        <p className={p}>
          Willst du nur den Absturz? Nimm den <Link href="/fake-blue-screen-of-death" className={link}>Fake Bluescreen</Link> oder lass das Glas
          mit dem <Link href="/broken-screen" className={link}>Displayschaden-Effekt</Link> springen.
        </p>
      </Section>

      <Section wide id="systems-heading" title="Windows Update Simulation und andere Systeme">
        <Table
          caption="Falsche Update-Bildschirme für jedes System"
          head={['System', 'Fake-Update-Bildschirm']}
          rows={[
            ['Windows 11, 10, 7, XP', 'Diese Seite: Auswahl der Windows-Version'],
            ['Mac', <Link key="mac" href="/fake-mac-update" className={link}>Mac Update Simulation</Link>],
            ['Chromebook', <Link key="cros" href="/fake-chrome-os-update" className={link}>Chrome OS Update Simulation</Link>],
            ['Ubuntu / Linux', <Link key="ub" href="/fake-ubuntu-update" className={link}>Ubuntu Terminal Update</Link>],
            ['Android', <Link key="and" href="/fake-android-update" className={link}>Android Update Simulation</Link>],
          ]}
        />
      </Section>

      <Section wide id="real-heading" title="Windows Update Simulation oder hängt ein echtes Update?">
        <p className={p}>
          Wenn ein echter Windows-Update-Bildschirm oder Windows-Ladebildschirm zu hängen scheint, kann diese Seite das nicht beheben. Diese
          Schritte helfen aber meistens:
        </p>
        <ul className={ul}>
          <li>Gib ihm Zeit. Große Updates können lange auf einer Prozentzahl stehen bleiben.</li>
          <li>Achte auf Festplattenaktivität. Eine blinkende Laufwerksleuchte bedeutet, dass noch gearbeitet wird.</li>
          <li>Nur als letzter Ausweg: Halte den Ein-/Aus-Knopf gedrückt, um neu zu starten. Windows macht ein fehlgeschlagenes Update meistens von selbst rückgängig.</li>
        </ul>
      </Section>
    </div>
  )
}
