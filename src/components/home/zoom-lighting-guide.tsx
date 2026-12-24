import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Zoom Lighting page (English). The main keyword sits in the H1 only;
 * other headings describe the task. Virtual-background terms ("zoom background") are left out on purpose.
 */
export function ZoomLightingGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Screen Setup">
        <p className={p}>
          The Zoom lighting screen turns a spare display into a soft, even fill light for your face. Open it on the device you want to use as the light,
          set it up, then double-tap or press F so it fills the whole display.
        </p>
        <h3 className={h3}>Brightness and Warmth</h3>
        <ul className={ul}>
          <li>Set Brightness anywhere from 20% to 100%. Full brightness gives the strongest zoom light; lower it for a gentle glow.</li>
          <li>Pick Warm (3000 K), Neutral (4500 K) or Daylight (6500 K), or open More and drag the color temperature slider from 2700 K to 6500 K.</li>
          <li>Turn on Custom color for a tinted light, such as a soft pink for a warmer skin tone.</li>
        </ul>
        <h3 className={h3}>Full or Frame</h3>
        <p className={p}>
          Full mode lights the whole display. Frame mode lights only a border around the edge, from 6% to 30% wide, for gentler video call lighting that is easier on your eyes when the screen is close to you.
        </p>
      </Section>

      <Section wide id="place-heading" title="Light Placement">
        <h3 className={h3}>Behind the Webcam</h3>
        <p className={p}>
          Webcam lighting works best from the front. Put the second screen just behind or beside your webcam, at about eye level, and angle it
          toward your face. Two screens, one on each side, give even video call lighting with almost no shadows.
        </p>
        <h3 className={h3}>Single Laptop Setup</h3>
        <p className={p}>
          A fullscreen light on the same laptop would cover your call window. Open the zoom light on your phone or a tablet instead and prop it
          up behind the laptop screen.
        </p>
      </Section>

      <Section wide id="setup-heading" title="Settings by Situation">
        <Table
          caption="Suggested light settings"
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

      <Section wide id="tips-heading" title="Video Call Tips">
        <ul className={ul}>
          <li>For the best lighting for Zoom calls, keep bright windows in front of you or to the side, never behind you, or your face turns into a silhouette.</li>
          <li>Match your video call light to the room: Warm under lamps, Daylight next to a window.</li>
          <li>Turn off a strong overhead light if it casts shadows under your eyes.</li>
          <li>If the screen light dims during a long meeting, lengthen the screen timeout in your device&apos;s display settings.</li>
        </ul>
      </Section>

      <Section wide id="ring-heading" title="Versus Ring Light">
        <p className={p}>
          This tool fills your face with flat, even fill light, which suits meetings and interviews. For the round catchlight in your eyes
          that creators like, try the <Link href="/ring-light" className={link}>ring light online</Link>. For a plain bright screen light, open{' '}
          <Link href="/" className={link}>the brightest white your screen can show</Link>.
        </p>
      </Section>
    </div>
  )
}
