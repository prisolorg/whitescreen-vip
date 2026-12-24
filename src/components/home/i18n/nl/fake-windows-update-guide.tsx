import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Nep Windows 10 Update (Nederlands). Vertaald uit de Engelse gids, met Nederlandse zoektermen:
 * nep Windows update / fake update scherm → grap instellen → andere systemen → echte update vast.
 * Knoppen heten zoals in de Nederlandse interface van de tool.
 */
export function FakeWindowsUpdateGuideNl() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Nep Windows update: vijf versies">
        <p className={p}>
          Kies de look onder Windows-versie in de instellingenkaart. Elke look bootst een echt updatescherm uit zijn tijd na, en er wordt niets gedownload of geïnstalleerd.
        </p>
        <ul className={ul}>
          <li>Windows 11: draaiende witte ring, &quot;Bezig met updates&quot; en het percentage eronder.</li>
          <li>Windows 10: zes draaiende puntjes en &quot;Zet de pc niet uit. Dit kan even duren.&quot;</li>
          <li>Windows 7: blauwe achtergrond, &quot;Windows-updates configureren&quot; en &quot;Zet de computer niet uit.&quot;</li>
          <li>XP: het blauwe installatiescherm met blokjesbalk en installatieberichten.</li>
          <li>XP opstarten: het logo op zwart met drie schuivende blauwe blokjes. Zonder percentage, dus Pauze stopt alleen de blokjes.</li>
        </ul>
      </Section>

      <Section wide id="prank-heading" title="Nep Windows update als grap: zo stel je het in">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Kies de Windows-versie die bij de computer past.</li>
          <li>Stel de updateduur en het startpercentage in, bijvoorbeeld 60 min vanaf 10%, of 10 min vanaf 80% voor een snel einde.</li>
          <li>Klik op Volledig scherm of druk op F. De cursor verdwijnt als de muis stilstaat.</li>
          <li>Loop weg en laat het percentage oplopen. Voor de twist klik je op BSOD-grap starten.</li>
          <li>Druk op Esc om de grap te onthullen. Er verandert niets aan de computer.</li>
        </ol>
        <Table
          caption="Instellingen van de nep update"
          head={['Instelling', 'Wat het doet']}
          rows={[
            ['Windows-versie', '11, 10, 7, XP-installatie of XP opstarten'],
            ['Updateduur', '5 tot 120 minuten van 0 tot 100%; standaard 30'],
            ['Starten bij', 'Het eerste percentage, 0 tot 90%; standaard 10%'],
            ['Pauze / Hervatten', 'Zet het percentage stil, zodat de update vast lijkt te zitten'],
            ['Herstarten', 'Begint weer bij je startpercentage'],
            ['BSOD-grap', 'Wisselt de update voor een blauw scherm; Update herstellen brengt hem terug'],
          ]}
        />
        <p className={p}>Bij 100% blijft het scherm drie seconden staan en begint dan opnieuw, dus de update wordt nooit klaar.</p>
        <p className={p}>
          Wil je alleen de crash? Gebruik de <Link href="/fake-blue-screen-of-death" className={link}>nep blue screen of death</Link> of laat
          het glas barsten met het <Link href="/broken-screen" className={link}>gebroken scherm effect</Link>.
        </p>
      </Section>

      <Section wide id="systems-heading" title="Nep Windows update en andere systemen">
        <Table
          caption="Nep update-schermen per systeem"
          head={['Systeem', 'Nep update-scherm']}
          rows={[
            ['Windows 11, 10, 7, XP', 'Deze pagina: keuze van de Windows-versie'],
            ['Mac', <Link key="mac" href="/fake-mac-update" className={link}>Nep Mac update</Link>],
            ['Chromebook', <Link key="cros" href="/fake-chrome-os-update" className={link}>Nep Chrome OS update</Link>],
            ['Ubuntu / Linux', <Link key="ub" href="/fake-ubuntu-update" className={link}>Nep Ubuntu update</Link>],
            ['Android', <Link key="and" href="/fake-android-update" className={link}>Nep Android update</Link>],
          ]}
        />
      </Section>

      <Section wide id="real-heading" title="Nep Windows update of een echte die vastzit?">
        <p className={p}>
          Lijkt een echt Windows update-scherm of laadscherm vast te zitten? Deze pagina kan dat niet oplossen, maar deze stappen helpen
          meestal:
        </p>
        <ul className={ul}>
          <li>Geef het tijd. Grote updates kunnen lang op één percentage blijven staan.</li>
          <li>Let op schijfactiviteit. Een knipperend schijflampje betekent dat hij nog bezig is.</li>
          <li>Houd alleen als laatste redmiddel de aan/uit-knop ingedrukt om opnieuw op te starten. Windows draait een mislukte update meestal zelf terug.</li>
        </ul>
      </Section>
    </div>
  )
}
