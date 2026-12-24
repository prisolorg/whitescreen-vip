import Link from 'next/link'
import { Section, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Hacked Screen page (English H1: Hacked Screen Prank). The main keyword sits in the H1 only;
 * other headings describe the task. Order follows demand: setting it up (~1.5K) →
 * what it shows / fake hacked screen (~0.3K) → "you have been hacked" pop-ups (~0.1K, with a scam warning).
 */
export function HackedScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Prank Setup">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Pick a style: Red alert or Green terminal.</li>
          <li>Type your own headline (up to 24 characters, SYSTEM HACKED by default).</li>
          <li>Turn on Siren sound if you want an alarm to go with it.</li>
          <li>Double-tap or press F for fullscreen, then leave the computer for your friend to find.</li>
        </ol>
        <p className={p}>Press Esc to leave fullscreen and end the hacked screen prank.</p>
        <h3 className={h3}>Alert Styles</h3>
        <p className={p}>
          Red alert looks like an emergency you have been hacked screen, with a pulsing red glow that grabs attention from across the room. Green terminal looks
          like an old hacker screen from the movies, which feels a little calmer and works well on camera.
        </p>
        <h3 className={h3}>Joke Reveal Note</h3>
        <p className={p}>
          A small line at the bottom says it is a harmless prank and how to exit. Leave it on for anyone who might really panic, or turn it
          off in the settings for a more convincing scene.
        </p>
      </Section>

      <Section wide id="shows-heading" title="On-Screen Effects">
        <ul className={ul}>
          <li>A blinking &ldquo;security breach detected&rdquo; warning above a glitching headline.</li>
          <li>Fake hacking steps such as &ldquo;Bypassing firewall&rdquo; and &ldquo;Decrypting password vault&rdquo;.</li>
          <li>A progress bar and a 59-second countdown that both loop, so the &ldquo;attack&rdquo; never really finishes.</li>
          <li>Scrolling fake logs, scanlines and a pulsing red or green glow.</li>
        </ul>
        <p className={p}>
          Nothing is installed and nothing on the computer is touched. The fake hacked screen is only a web page with animations, and closing the tab ends it. Press Restart to run the scene from the beginning, which helps when you film several takes.
        </p>
      </Section>

      <Section wide id="uses-heading" title="Best Occasions">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">April Fools&apos; Day:</strong> leave the fake hacked screen on a family laptop and wait for the reaction.
          </li>
          <li>
            <strong className="text-foreground">Videos and short films:</strong> a hacker screen with a believable &ldquo;we&apos;ve been breached&rdquo; moment
            without showing a real system.
          </li>
          <li>
            <strong className="text-foreground">Escape rooms and parties:</strong> a dramatic security breach screen for a cyber-themed game.
          </li>
          <li>
            <strong className="text-foreground">Security talks:</strong> show what scary pop-ups look like before explaining how to spot a
            real scam.
          </li>
        </ul>
      </Section>

      <Section wide id="rules-heading" title="Friendly Pranking">
        <ul className={ul}>
          <li>Play the you have been hacked prank only on people who will laugh, and reveal the joke within a minute.</li>
          <li>Skip work computers, where it could alarm the IT team, and anyone easily scared.</li>
          <li>Keep the &ldquo;just kidding&rdquo; note on if you&apos;re unsure how they&apos;ll react.</li>
        </ul>
        <p className={p}>
          More screen pranks: the <Link href="/hacker-typer" className={link}>hacker typer</Link>, the{' '}
          <Link href="/broken-screen" className={link}>broken screen prank</Link> and the{' '}
          <Link href="/fake-blue-screen-of-death" className={link}>fake blue screen of death</Link>.
        </p>
      </Section>

      {/* Cluster: you have been hacked screen / you've been hacked screen (~0.1K) */}
      <Section wide id="real-heading" title="Real Scam Pop-Ups">
        <p className={p}>
          A hacking warning you didn&apos;t open yourself, asking you to call a number or pay, is almost always a scam:
        </p>
        <ul className={ul}>
          <li>Don&apos;t call the number, pay, or let anyone connect to your computer.</li>
          <li>Close the browser. If it won&apos;t close, use your system&apos;s task manager or force-quit option.</li>
          <li>Run your antivirus, and change passwords from another device if you entered any.</li>
        </ul>
      </Section>
    </div>
  )
}
