import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Zoom Lighting page (English). The main keyword sits in the H1 only;
 * other headings describe the task. Virtual-background terms ("zoom background") are left out on purpose.
 */
export function ZoomLightingGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="How to Turn Your Screen Into a Light">
        <p className={p}>
          Zoom lighting turns a spare screen into a soft, even light for your face. Open it on the device you want to use as the light,
          set it up, then double-tap or press F so it fills the whole display.
        </p>
        <h3 className={h3}>Brightness, Warmth and Custom Colors</h3>
        <ul className={ul}>
          <li>Set Brightness anywhere from 20% to 100%. Full brightness gives the strongest light; lower it for a gentle glow.</li>
          <li>Pick Warm (3000 K), Neutral (4500 K) or Daylight (6500 K), or open More and drag the color temperature slider from 2700 K to 6500 K.</li>
          <li>Turn on Custom color for a tinted light, such as a soft pink for a warmer skin tone.</li>
        </ul>
        <h3 className={h3}>Full Screen or Frame Mode</h3>
        <p className={p}>
          Full mode lights the whole display. Frame mode lights only a border around the edge, from 6% to 30% wide, for a gentler light
          that is easier on your eyes when the screen is close to you.
        </p>
      </Section>

      <Section wide id="place-heading" title="Where to Place the Light">
        <h3 className={h3}>Second Monitor, Tablet or Phone Behind the Webcam</h3>
        <p className={p}>
          The light works best from the front. Put the second screen just behind or beside your webcam, at about eye level, and angle it
          toward your face. Two screens, one on each side, remove shadows almost completely.
        </p>
        <h3 className={h3}>Only Have One Laptop?</h3>
        <p className={p}>
          A fullscreen light on the same laptop would cover your call window. Open this page on your phone or a tablet instead and prop it
          up behind the laptop screen.
        </p>
      </Section>

      <Section wide id="setup-heading" title="Best Settings for Each Situation">
        <Table
          caption="Suggested Zoom lighting settings"
          head={['Situation', 'Try this']}
          rows={[
            ['Daytime meeting by a window', 'Daylight (6500 K), so the screen matches the sunlight'],
            ['Evening video call', 'Warm (3000 K) at 60–80% brightness'],
            ['Office with ceiling lights', 'Neutral (4500 K), with the screen just above your webcam'],
            ['Shadows on one side of your face', 'Add a second screen on the darker side'],
            ['Glasses showing a bright reflection', 'Lower the brightness or use Frame mode, and raise the screen slightly'],
          ]}
        />
      </Section>

      <Section wide id="tips-heading" title="Tips for Better Light on Video Calls">
        <ul className={ul}>
          <li>Keep bright windows in front of you or to the side, never behind you, or your face turns into a silhouette.</li>
          <li>Match the color of the room: Warm under lamps, Daylight next to a window.</li>
          <li>Turn off a strong overhead light if it casts shadows under your eyes.</li>
          <li>If the light screen dims during a long meeting, lengthen the screen timeout in your device&apos;s display settings.</li>
        </ul>
      </Section>

      <Section wide id="ring-heading" title="Screen Light vs a Ring Light">
        <p className={p}>
          Zoom lighting fills your face with flat, even light, which suits meetings and interviews. For the round catchlight in your eyes
          that creators like, try the <Link href="/ring-light" className={link}>ring light online</Link>. For a plain bright light, open{' '}
          <Link href="/" className={link}>the brightest white your screen can show</Link>.
        </p>
      </Section>
    </div>
  )
}
