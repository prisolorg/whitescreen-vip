import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Zoom Meeting Screen page (English). The main keyword sits in the H1 only; other headings describe
 * the task. Order follows search demand: fake zoom meeting (screen) setup (~2.2K) → fake zoom call for videos, classes and
 * pranks (~510 + video, class, generic fake meeting ~340) → Teams and Google Meet versions (~390).
 * Facts match FakeCallScreen (appType="zoom"): black gallery view; top bar with a green shield, a "Recording…" badge, the
 * meeting title (hidden on phones) and View; tiles show names when cameras are off, red mute icons and a green speaker
 * border; bottom bar with Mute, Start Video, Participants (6), Chat, Share Screen, Record, Reactions and a red End.
 * settings card: Meeting Title up to 40 characters, Your camera, Mic muted, Show recording; no audio, no timer.
 */
export function FakeZoomMeetingGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fake zoom meeting screen / fake zoom meeting / fake zoom (~2.2K) */}
      <Section wide id="look-heading" title="A Gallery-View Call With Nobody On It">
        <p className={p}>
          The fake Zoom meeting copies a call in gallery view on a black background. It&apos;s a screen, not a call: there is no audio,
          nobody can join, and nothing connects to Zoom or any account.
        </p>
        <h3 className={h3}>Names, Mute Icons and the Green Speaker Border</h3>
        <p className={p}>
          Your tile sits beside five colleagues whose cameras are &quot;off&quot;, so each tile shows their name in large text. Red mute
          icons mark everyone who isn&apos;t talking, and a green border jumps to a new speaker every few seconds.
        </p>
        <h3 className={h3}>The Recording Badge and Bottom Toolbar</h3>
        <p className={p}>
          The top bar shows a green security shield, a &quot;Recording…&quot; badge, your meeting title and a View button. Along the
          bottom sit Mute, Start Video, Participants (showing 6), Chat, a green Share Screen, Record, Reactions and a red End button.
        </p>
      </Section>

      <Section wide id="setup-heading" title="Three Steps to a Convincing Call">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Type a meeting title of up to 40 characters in the settings, and switch off Show recording if you want a quieter look.</li>
          <li>Press F or Go fullscreen so the fake Zoom meeting fills the screen and the cursor hides.</li>
          <li>Press Esc when you&apos;re finished.</li>
        </ol>
        <h3 className={h3}>Putting Your Camera in the &quot;You&quot; Tile</h3>
        <p className={p}>
          Turn on Your camera and your live camera replaces the &quot;You&quot; label. Your browser asks for permission first. The
          video stays on your device, is never recorded or uploaded, and the microphone is never used.
        </p>
        <h3 className={h3}>Buttons That Work</h3>
        <ul className={ul}>
          <li>Mute and Unmute (or Mic muted in the settings) add or remove the red mic icon on your tile.</li>
          <li>Start Video and Stop Video switch your camera preview on and off.</li>
          <li>Reactions puts a raised hand next to your name.</li>
        </ul>
      </Section>

      {/* Cluster: fake zoom call (~510) + fake meeting (~220) + video / camera off (~70) + class (~50) */}
      <Section wide id="uses-heading" title="For Videos, Classes and Pranks">
        <p className={p}>A fake Zoom call is handy whenever you need a believable meeting on screen without a real one:</p>
        <Table
          caption="Ways to use the fake Zoom meeting screen"
          head={['Use', 'Tip']}
          rows={[
            ['Film, TikTok and YouTube props', 'Screen-record it in fullscreen for a fake meeting video'],
            ['A practice class or presentation', 'Turn your camera on and rehearse in a call-like layout'],
            ['Screenshots and mockups', 'Set a meeting title, then take a screenshot'],
            ['Harmless prank', 'Show a friend a "meeting" they forgot to join, then reveal it'],
          ]}
        />
        <p className={p}>
          Need sound? The fake Zoom meeting is silent, so add chatter or a voice track in your video editor.
        </p>
      </Section>

      {/* Cluster: fake teams meeting / fake google meet / fake meet (~390) */}
      <Section wide id="other-heading" title="Teams, Google Meet or a Huddle Instead?">
        <ul className={ul}>
          <li>
            <Link href="/fake-teams-meeting" className={link}>Fake Teams meeting</Link>: controls and a red Leave button in the top bar,
            with a running timer.
          </li>
          <li>
            <Link href="/fake-google-meet" className={link}>Fake Google Meet</Link>: rounded tiles, initials for cameras that are off and a
            meeting code.
          </li>
          <li>
            <Link href="/fake-slack-huddle" className={link}>Fake Slack huddle</Link>: a small huddle window with avatars.
          </li>
        </ul>
        <p className={p}>
          Whichever you pick, don&apos;t pass a fake call off as attendance at a real one. This page is an independent simulation and is not
          affiliated with Zoom.
        </p>
      </Section>
    </div>
  )
}
