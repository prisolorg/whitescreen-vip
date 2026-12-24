import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Mac Update page, H1 "Fake Mac Update Screen" (English). Headings are 2–3 words on related terms,
 * without the H1. Keyword plan: main keyword in the glance answer and one FAQ; partials fake update screen / mac update
 * screen / fake update ×2; semantic prank screen / apple update screen / apple loading screen ×2; line phrases "make a Mac
 * look like it's updating" and "prank a friend with a frozen update" ×2. "update screen" is capped near 1% (H1 counts
 * twice), so other text says install, progress bar or the screen.
 * Facts match the tool: Screen Black / White; More: Update time 5–120 minutes, Start at 0–90%, Time remaining on/off,
 * Restart button; the bar stalls and jumps; when it fills the screen goes dark, shows the logo, then a new install begins;
 * F or Fullscreen hides menu bar, Dock and cursor; Esc exits.
 */
function Timeline({ who, steps }: { who: string; steps: [string, string][] }) {
  return (
    <div className="rounded-lg border border-border p-4">
      <strong className="text-foreground">{who}</strong>
      <ol className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
        {steps.map(([t, s]) => (
          <li key={t} className="flex gap-3">
            <span className="w-11 shrink-0 font-mono text-foreground/70">{t}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function FakeMacUpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="look-heading" title="Install Look">
        <p className={p}>
          This page copies what a Mac shows while it installs a new version of macOS: the logo, a thin rounded progress bar and a line of
          gray text with the time left. It is the classic apple update screen people recognise from every big system upgrade. Nothing is
          downloaded or installed, and your computer stays exactly as it was.
        </p>
        <p className={p}>
          Because it runs in a browser tab, it is the easiest way to make a Mac look like it&apos;s updating without touching any system
          setting. Close the tab or press Esc and everything is back to normal in a second.
        </p>
        <h3 className={h3}>Stall Pattern</h3>
        <p className={p}>
          A real install never moves at a steady pace, so this one doesn&apos;t either. The bar races ahead, sits still for a while, then
          jumps again. The text starts with &quot;Calculating time remaining…&quot;, switches to &quot;About 25 minutes remaining&quot;
          and ends on &quot;Less than a minute remaining&quot;. Each run uses a different pattern of pauses, so nobody can learn the rhythm.
        </p>
        <h3 className={h3}>Reboot Loop</h3>
        <p className={p}>
          When the bar fills, the display goes dark for a moment, then shows the logo on its own, like an apple loading screen while the
          machine boots back up. After that a fresh install begins, so it can run for as long as you like. That dark pause followed by the
          logo matches a real mac boot screen closely enough to fool most people from a few steps away.
        </p>
        <p className={p}>
          Most people have sat through at least one long system upgrade, so a frozen bar triggers instant recognition and a little dread.
          That shared memory is what turns a plain prank screen into a good joke: nobody questions an apple update screen, they just sigh
          and wait. The apple loading screen between installs adds to it, because it looks like the machine has restarted on its own.
        </p>
        <p className={p}>
          The same trick helps outside pranks too. Video makers who need to make a Mac look like it&apos;s updating on camera can set the
          exact percentage and time left they want, and repeat the shot as many times as needed without waiting for a real download.
        </p>
      </Section>

      <Section wide id="setup-heading" title="Setup Steps">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open this page on the Mac you want to prank and pick Black or White to match its startup look.</li>
          <li>In the settings, set Update time. A long one, like 120 minutes, keeps the bar barely moving.</li>
          <li>Press F or click Fullscreen. The menu bar, Dock and cursor disappear.</li>
          <li>Walk away, then press Esc to end the joke.</li>
        </ol>
        <h3 className={h3}>Option Guide</h3>
        <Table
          caption="Settings for the fake install"
          head={['Setting', 'Range', 'What it does']}
          rows={[
            ['Screen', 'Black or White', 'Most Macs show black; some show white with a dark logo'],
            ['Update time', '5–120 minutes', 'How long one full install takes'],
            ['Start at', '0–90%', 'Begin partway through, as if the update has been running a while'],
            ['Time remaining', 'On or Off', 'Hide the estimate for a bar that gives nothing away'],
            ['Restart', 'Button', 'Start a new install from your chosen point'],
          ]}
        />
        <h3 className={h3}>Realism Tips</h3>
        <ul className={ul}>
          <li>Start at around 40% so it looks like the update began before they arrived.</li>
          <li>Stop the display from sleeping mid-joke: System Settings → Lock Screen → Turn display off when inactive → Never.</li>
          <li>Close other windows first, so nothing pops up over the install.</li>
          <li>Match the color: newer laptops usually show black, while some desktops show white with a dark logo.</li>
        </ul>
        <p className={p}>
          A convincing fake update screen is mostly about patience: the longer the bar sits still, the more believable it gets. That is
          also what makes it a good prank screen for anyone who has waited through a real macOS upgrade.
        </p>
      </Section>

      <Section wide id="devices-heading" title="Other Devices">
        <p className={p}>
          It runs in any browser, so the same page works as an ipad update screen or on an iPhone in Safari, which makes it a quick fake ios
          update too. Tap Fullscreen and it fills the display. On a Windows laptop it makes a fun &quot;did you switch computers?&quot;
          moment, and on a MacBook it passes for a genuine macbook update screen.
        </p>
        <p className={p}>
          Want a look that matches another system? Try the{' '}
          <Link href="/fake-windows-update-screen" className={link}>fake Windows update</Link>, the{' '}
          <Link href="/fake-chrome-os-update" className={link}>fake Chromebook update</Link> or the{' '}
          <Link href="/fake-ubuntu-update" className={link}>fake Ubuntu update</Link>. For phones, the{' '}
          <Link href="/broken-screen" className={link}>broken screen prank</Link> is a quick alternative.
        </p>
      </Section>

      <Section wide id="scenarios-heading" title="Prank Timelines">
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Timeline
            who="Office coworker"
            steps={[
              ['0:00', 'Their MacBook is open while they grab coffee. Black, Start at 40%, 120 minutes, Fullscreen.'],
              ['0:05', 'They come back, sigh at the bar and decide to wait it out.'],
              ['0:10', 'The bar still hasn’t moved much. You press Esc and own up.'],
            ]}
          />
          <Timeline
            who="Older sibling"
            steps={[
              ['0:00', 'White screen on the family laptop to prank a friend with a frozen update, or a younger brother before homework.'],
              ['0:03', 'Time remaining says 25 minutes; homework suddenly looks impossible.'],
              ['0:06', 'Reveal, then laugh about it together.'],
            ]}
          />
          <Timeline
            who="Teacher on April Fools’"
            steps={[
              ['0:00', 'The classroom iMac goes on the projector with the fake update prank already running.'],
              ['0:01', 'Groans when the bar stalls at 12%.'],
              ['0:02', 'Esc, and the real lesson starts with everyone awake.'],
            ]}
          />
          <Timeline
            who="YouTuber filming a sketch"
            steps={[
              ['0:00', 'Time remaining on, Start at 85%, 5 minutes, so the bar finishes on camera.'],
              ['0:04', 'The reboot loop shows the logo for a clean transition shot.'],
              ['0:05', 'Restart for a second take from the same point.'],
            ]}
          />
          <Timeline
            who="Freelancer at a café"
            steps={[
              ['0:00', 'Leaves the laptop on an install screen while ordering, as a polite “don’t touch” sign.'],
              ['0:04', 'Nobody borrows the charger or pokes the trackpad.'],
              ['0:05', 'Back at the table, Esc, and work continues.'],
            ]}
          />
        </div>
        <p className={p}>
          Each one works because the prank stays short. If the goal is to prank a friend with a frozen update, keep the reveal within a few
          minutes so it stays funny.
        </p>
      </Section>

      <Section wide id="stalls-heading" title="Actual Stalls">
        <p className={p}>
          If you landed here because your own mac update screen hasn&apos;t moved for hours, that is a different problem. A mac stuck on
          update usually just needs more time: large upgrades can sit on one spot for 30 minutes or more. If nothing changes for several
          hours, hold the power button to shut down, start again and let the installer retry.
        </p>
        <p className={p}>
          A macbook stuck on loading screen after an update can often be fixed by starting in safe mode, freeing disk space or reinstalling
          the system from recovery, which keeps your files. A mac update stuck on apple logo for a long time is worth taking to an
          authorised repair shop if those steps fail. A real mac loading screen never asks for payment or a phone number, so treat any pop-up
          that does as a scam.
        </p>
      </Section>

      <Section wide id="safe-heading" title="Fair Play">
        <ul className={ul}>
          <li>Skip shared work machines, where a stalled install could send someone to the IT team.</li>
          <li>Never use a fake update to keep someone from real work, or to make them think their Mac needs a paid repair.</li>
          <li>
            This page is an independent simulation and is not affiliated with, endorsed by or sponsored by Apple. Product names belong to
            their owners, and it is not a fake apple update from any official source.
          </li>
        </ul>
        <p className={p}>
          Used kindly, it is a harmless fake macos update joke, a handy video prop and a fake macbook update for April Fools&apos; Day that
          ends the moment you press Esc. Any fake update screen should end with a laugh, not a support ticket.
        </p>
      </Section>
    </div>
  )
}
