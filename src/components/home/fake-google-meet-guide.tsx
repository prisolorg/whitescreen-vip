import Link from 'next/link'
import { Section, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Google Meet Screen page (English). The main keyword sits in the H1 only;
 * other headings describe the task in plain words.
 */
export function FakeGoogleMeetGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="look-heading" title="What the Simulated Call Looks Like">
        <p className={p}>
          The fake Google Meet screen copies the feel of a Meet-style call: a charcoal background, rounded video tiles and a row of round
          buttons along the bottom. Nobody is really on the call, and nothing connects to Google or any other service.
        </p>
        <h3 className={h3}>Participant Tiles and the Speaking Outline</h3>
        <p className={p}>
          You get your own tile labelled &quot;You&quot; plus five named colleagues, each shown with an initial avatar as if their camera
          were off. A blue outline moves from tile to tile, so it always looks like someone is talking.
        </p>
        <h3 className={h3}>Call Controls and the Bottom Bar</h3>
        <p className={p}>
          The bottom bar shows the current time, your meeting title and the placeholder code abc-defg-hij. In the middle sit the microphone
          and camera buttons, captions, raise hand, present now, more options and a red leave button. On the right are meeting details,
          people and chat.
        </p>
      </Section>

      <Section wide id="setup-heading" title="How to Set It Up in Fullscreen">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Type your own Meeting Title in the settings, such as &quot;Weekly Team Sync&quot;.</li>
          <li>Press F or tap Go fullscreen so the call fills the display and the browser bar disappears.</li>
          <li>Click the microphone or camera button to mute or unmute, just like in a real meeting.</li>
          <li>Press Esc, or move the mouse and use the close button, to leave.</li>
        </ol>
        <h3 className={h3}>Turning On Your Camera Preview</h3>
        <p className={p}>
          Turn on Your camera in the settings to show your real camera in your own tile. Your browser asks for permission first. The video stays
          on your device: it is never recorded or uploaded, and the microphone is never used.
        </p>
      </Section>

      <Section wide id="uses-heading" title="Ways to Use It">
        <h3 className={h3}>Looking Busy at Your Desk</h3>
        <p className={p}>
          Leave the call running fullscreen on a second monitor and it looks like you are sitting in on a meeting, complete with a moving
          speaker outline and a ticking clock.
        </p>
        <h3 className={h3}>Props for Videos, Films and Tutorials</h3>
        <p className={p}>
          Need a video call in the background of a scene, a slide or a how-to video? This fake Google Meet window gives you one without
          inviting real people or showing anyone&apos;s private details.
        </p>
        <h3 className={h3}>Practising How You Look on Camera</h3>
        <p className={p}>
          Turn on the camera preview to check your lighting, framing and background before an interview or class. Pair it with{' '}
          <Link href="/zoom-lighting" className={link}>
            video call lighting
          </Link>{' '}
          if your face looks too dark.
        </p>
        <h3 className={h3}>Harmless Office Pranks</h3>
        <p className={p}>
          Let a friend think you joined a meeting by mistake, then show them it is just a browser page. Keep it light and reveal the joke
          quickly.
        </p>
      </Section>

      <Section wide id="screenshot-heading" title="Taking a Screenshot or Screen Recording">
        <p className={p}>
          Go fullscreen, wait for the blue outline to land on the tile you want, then use your device&apos;s own screenshot or screen
          recording tool. Change the meeting title first so the image fits your story.
        </p>
        <p className={p}>
          Want a different layout? Try the <Link href="/fake-zoom-meeting" className={link}>fake Zoom meeting screen</Link> or the{' '}
          <Link href="/fake-teams-meeting" className={link}>fake Teams meeting screen</Link>.
        </p>
      </Section>

      <Section wide id="safe-heading" title="Using It Safely and Honestly">
        <ul className={ul}>
          <li>Use it for fun, props and practice, not to fake attendance at school or work.</li>
          <li>Never use a screenshot to trick someone into sending money or personal information.</li>
          <li>
            This page is an independent simulation and is not affiliated with, endorsed by or sponsored by Google. Product names belong to
            their owners.
          </li>
        </ul>
      </Section>
    </div>
  )
}
