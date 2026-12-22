import Link from 'next/link'
import { Section, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Teams Meeting Screen page (English). The main keyword sits in the H1 only; other headings describe
 * the task. Order follows search demand: fake meeting screen / meeting screen (~780) → fake teams meeting screen / fake
 * teams meeting / video (~210) → teams call screenshot / teams call screen / teams screen (~190). "fake zoom screen" (~40)
 * is linked to the Zoom version. Facts match FakeCallScreen (appType="teams"): top bar with a timer from 00:00 and the
 * settings card: Meeting Title (up to 40 characters), Your camera, Mic muted; Chat, People, Raise, React, Camera, Mic, Share and a red Leave; your tile plus five
 * colleagues with initials; a purple speaking ring that moves every 4 seconds; phones show 4 tiles.
 */
export function FakeTeamsMeetingGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fake meeting screen / meeting screen (~780) */}
      <Section wide id="what-heading" title="Inside the Call Window">
        <p className={p}>
          The fake Teams meeting screen copies a call in progress in the dark theme. Nobody is really on the line, and nothing connects to
          Teams or any account.
        </p>
        <h3 className={h3}>The Top Bar: Timer, Title and Buttons</h3>
        <p className={p}>
          On the left, a meeting timer counts up from 00:00 next to your meeting title. On the right sit Chat, People, Raise, React, Camera,
          Mic, Share and a red Leave button, just where you&apos;d expect them.
        </p>
        <h3 className={h3}>Five Colleagues and a Moving Speaker Ring</h3>
        <p className={p}>
          Your own tile sits beside five named colleagues shown with initial avatars, as if their cameras were off. A purple ring moves to a
          new &quot;speaker&quot; every few seconds, so the call always looks lively. On a phone, four tiles fit on screen.
        </p>
      </Section>

      {/* Cluster: fake teams meeting screen / fake teams meeting / fake teams meeting video (~210) */}
      <Section wide id="setup-heading" title="Getting It Ready in Under a Minute">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Type a Meeting Title of up to 40 characters in the settings, such as &quot;Q4 Planning&quot;.</li>
          <li>Press F or Go fullscreen so the fake Teams meeting fills the display and the cursor hides.</li>
          <li>Press Esc when you&apos;re done.</li>
        </ol>
        <h3 className={h3}>Showing Your Real Camera</h3>
        <p className={p}>
          Turn on Your camera in the settings to put your live camera in your own tile. Your browser asks for permission first. The video stays
          on your device: it is never recorded or uploaded, and the microphone is never used.
        </p>
        <h3 className={h3}>Buttons That Respond</h3>
        <ul className={ul}>
          <li>Mic mutes and unmutes you, and a muted icon appears on your tile.</li>
          <li>Camera switches your preview on and off.</li>
          <li>Raise puts a raised hand next to your name.</li>
        </ul>
      </Section>

      <Section wide id="uses-heading" title="When It Comes in Handy">
        <h3 className={h3}>Video Props and Class Demos</h3>
        <p className={p}>
          Need a call on screen in a sketch, a tutorial or a lesson about online meetings? The fake Teams meeting gives you one with the
          exact title you want and no real people to coordinate.
        </p>
        <h3 className={h3}>Rehearsing How You Look on Camera</h3>
        <p className={p}>
          Turn on the camera preview in the fake Teams meeting to check your framing, lighting and background in a call-like layout before a real meeting.
        </p>
        <h3 className={h3}>A Light Office Prank</h3>
        <p className={p}>
          Leave it running on a friend&apos;s screen with a title like &quot;Urgent: Your Desk Move&quot;, then let them in on it quickly.
        </p>
      </Section>

      {/* Cluster: teams call screenshot / teams call screen / teams screen (~190) */}
      <Section wide id="screenshot-heading" title="Capturing a Call Screenshot or Clip">
        <p className={p}>
          For a slide, meme or video, set the title of your fake Teams meeting, go fullscreen and wait for the purple ring to land on the tile you want. Then take a
          screenshot or screen recording with your device&apos;s own tools.
        </p>
      </Section>

      <Section wide id="more-heading" title="Zoom and Google Meet Versions">
        <p className={p}>
          Matching a different app? Try the <Link href="/fake-zoom-meeting" className={link}>fake Zoom meeting screen</Link> or the{' '}
          <Link href="/fake-google-meet" className={link}>fake Google Meet screen</Link>. Whichever you use, don&apos;t pass a fake call off
          as attendance at a real one. This page is an independent simulation and is not affiliated with Microsoft.
        </p>
      </Section>
    </div>
  )
}
