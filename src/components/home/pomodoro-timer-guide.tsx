import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Pomodoro Timer page (English). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan: main keyword in the glance answer and one FAQ answer; partials pomodoro technique / pomodoro method /
 * pomodoro clock ×2; semantic 25 minute timer / tomato timer / study timer ×2; line phrases "study in 25 minute blocks"
 * and "beat procrastination one session at a time" ×2; high-volume variants mentioned once. Brand names are left out.
 * Facts match PomodoroTimer: phases Focus / Short break / Long break (25 / 5 / 15 by default); settings: Auto-start next (on),
 * Chime Alert switch, Focus 5–90 min (step 5), Short break 1–20 min, Long break 5–45 min (step 5), Sessions before long break 2–8;
 * time left shows in the tab title while running; Space to start or pause, F for fullscreen.
 */
type Seg = ['f' | 's' | 'l', number]

function Strip({ segs }: { segs: Seg[] }) {
  const total = segs.reduce((a, [, m]) => a + m, 0)
  const color = { f: 'bg-red-500/80', s: 'bg-emerald-500/70', l: 'bg-sky-500/70' }
  return (
    <div className="mt-2 flex h-3 w-full overflow-hidden rounded-full" aria-hidden="true">
      {segs.map(([k, m], i) => (
        <span key={i} className={`${color[k]} border-r border-background last:border-r-0`} style={{ width: `${(m / total) * 100}%` }} />
      ))}
    </div>
  )
}

function Routine({ who, pattern, segs, children }: { who: string; pattern: string; segs: Seg[]; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border p-4">
      <div className="flex items-baseline justify-between gap-3">
        <strong className="text-foreground">{who}</strong>
        <span className="font-mono text-xs text-muted-foreground">{pattern}</span>
      </div>
      <Strip segs={segs} />
      <p className={p}>{children}</p>
    </div>
  )
}

const classic: Seg[] = [['f', 25], ['s', 5], ['f', 25], ['s', 5], ['f', 25], ['s', 5], ['f', 25], ['l', 15]]

export function PomodoroTimerGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="technique-heading" title="Method Basics">
        <p className={p}>
          The Pomodoro Technique is a simple time management method created by Francesco Cirillo in the late 1980s. You work in short,
          focused sprints called pomodoros and rest between them. This page runs the whole cycle for you:
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Pick one task.</li>
          <li>Focus on it for 25 minutes.</li>
          <li>Take a 5-minute short break.</li>
          <li>Repeat. After four pomodoros, take a longer 15-minute break.</li>
        </ol>
        <p className={p}>
          The countdown moves from focus to break on its own, plays a chime when each phase ends and counts the sessions you finish. If
          you have ever wondered what is pomodoro in practice, it is exactly this loop: a 25 minute timer, a short rest, and a tally of
          finished blocks that shows real progress.
        </p>
        <p className={p}>
          The Pomodoro method works because a short, fixed block is easier to start than an open-ended task. Knowing a break is coming makes
          it simpler to ignore distractions, and the tally of finished sessions helps you beat procrastination one session at a time.
        </p>
        <h3 className={h3}>Tomato Origins</h3>
        <p className={p}>
          &quot;Pomodoro&quot; is Italian for tomato. Cirillo timed his first sessions with a tomato-shaped kitchen timer, which is why the
          method is also known as the tomato timer or tomato clock technique. This version keeps the idea but swaps the ticking dial for a
          quiet on-screen tomato timer you can resize to any display.
        </p>
      </Section>

      <Section wide id="study-heading" title="Revision Blocks">
        <p className={p}>
          Using the Pomodoro technique for studying turns this page into a dependable study timer: short blocks are easier to start, and
          the breaks keep your focus fresh through a long revision session. Many students find it easiest to study in 25 minute blocks,
          one topic per block.
        </p>
        <ul className={ul}>
          <li>Give each pomodoro one clear goal, like a chapter, a problem set or 20 flashcards.</li>
          <li>Put your phone away until the break.</li>
          <li>Write down stray thoughts and deal with them in the break, not mid-session.</li>
          <li>Use each pomodoro break to stand up; use the long break to move around, drink water or get fresh air.</li>
          <li>Count your finished sessions to see how well the Pomodoro study method works for you.</li>
        </ul>
        <p className={p}>
          A good timer for studying should disappear into the background. Go fullscreen, hide everything else, and let the ring show how
          much of the block is left. Pomodoro study works best when every session has a finish line you can see.
        </p>
      </Section>

      <Section wide id="settings-heading" title="Cycle Settings">
        <p className={p}>Pick a cycle in the settings: 25 / 5, 50 / 10 or 15 / 3, matching the setups below. Or tap Custom and use the − and + buttons to set the focus length, both breaks and how many sessions come before a long break.</p>
        <Table
          caption="Popular focus and break setups"
          head={['Setup', 'Focus', 'Short break', 'Long break', 'Good for']}
          rows={[
            ['Classic 25/5', '25 min', '5 min', '15 min after 4', 'Most work and studying'],
            ['Deep work 50/10', '50 min', '10 min', '20–30 min after 3', 'Writing, coding, long reading'],
            ['Short bursts 15/3', '15 min', '3 min', '15 min after 4', 'Getting started on hard tasks'],
          ]}
        />
        <h3 className={h3}>Custom Lengths</h3>
        <ul className={ul}>
          <li>Focus can be 5 to 90 minutes, short breaks 1 to 20 and long breaks 5 to 45.</li>
          <li>Sessions before long break runs from 2 to 8; 4 is the classic choice.</li>
          <li>Turn off Auto-start next to begin each phase yourself.</li>
          <li>Turn the chime off for silent sessions in a library or office.</li>
        </ul>
        <p className={p}>
          The pomodoro 50 10 split suits work that takes a while to warm up, such as writing or coding: pick 50 / 10 and you have a
          50 minute timer with a built-in 10-minute rest. Short 15/3 bursts are the opposite, ideal for tasks you keep putting off.
        </p>
      </Section>

      <Section wide id="online-heading" title="Tab Countdown">
        <p className={p}>
          This online pomodoro timer runs in your browser on a PC, Mac, Chromebook, tablet or phone, with no pomodoro app or extension to
          install and no account.
        </p>
        <ul className={ul}>
          <li>The countdown shows in the browser tab title, so you can keep working in another tab.</li>
          <li>It keeps accurate time even when the tab is in the background.</li>
          <li>Press Space to start or pause, and F for a big fullscreen pomodoro clock.</li>
        </ul>
        <p className={p}>
          It works just as well as a focus timer, work timer or productivity timer for any task you want to box into sprints. On a spare
          monitor the large ring doubles as a pomodoro clock the whole room can see, which fans of a pomodoro timer aesthetic setup often
          pair with a dark, tidy desk.
        </p>
        <p className={p}>
          Looking for a pomodoro timer with music? The page only plays a short chime, so open your own playlist in another tab and lower
          its volume during focus blocks. Need a single 25 min timer instead of a full cycle? The{' '}
          <Link href="/countdown-timer" className={link}>countdown timer</Link> has one-tap presets.
        </p>
      </Section>

      <Section wide id="routines-heading" title="Real Routines">
        <p className="mt-1 text-xs text-muted-foreground">
          <span className="mr-3"><span className="mr-1 inline-block h-2 w-2 rounded-full bg-red-500/80" />Focus</span>
          <span className="mr-3"><span className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-500/70" />Short break</span>
          <span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-sky-500/70" />Long break</span>
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Routine who="College student cramming" pattern="25/5 × 4 + 15" segs={classic}>
            Runs the classic cycle the night before an exam to study in 25 minute blocks, one past paper section per block, phone in
            another room.
          </Routine>
          <Routine who="Developer doing deep work" pattern="50/10 × 3 + 25" segs={[['f', 50], ['s', 10], ['f', 50], ['s', 10], ['f', 50], ['l', 25]]}>
            Sets Focus to 50, Short break to 10 and Sessions to 3. Long blocks leave time to load a problem into their head before the
            chime.
          </Routine>
          <Routine who="Easily distracted writer" pattern="15/3 × 4 + 15" segs={[['f', 15], ['s', 3], ['f', 15], ['s', 3], ['f', 15], ['s', 3], ['f', 15], ['l', 15]]}>
            Uses short bursts to beat procrastination one session at a time. Once the words are flowing, they switch back to 25-minute
            blocks.
          </Routine>
          <Routine who="Remote worker clearing email" pattern="25/5, manual" segs={[['f', 25], ['s', 5], ['f', 25], ['s', 5]]}>
            Turns Auto-start next off so a call or a colleague never eats into a break. Two blocks clear the inbox before lunch.
          </Routine>
          <Routine who="Teacher running class sprints" pattern="20/5 × 2" segs={[['f', 20], ['s', 5], ['f', 20], ['s', 5]]}>
            Puts the countdown on the projector in fullscreen with the chime on. Students work until the chime, then share answers in the
            break.
          </Routine>
        </div>
      </Section>

      <Section wide id="slipups-heading" title="Common Slipups">
        <ul className={ul}>
          <li>Skipping breaks: they are part of the method, not a reward, and skipping them leads to slower afternoons.</li>
          <li>Changing tasks mid-block: note the new idea and come back to it in the break.</li>
          <li>Picking blocks that are too long: if you keep stopping early, drop to 15 or 20 minutes for a week, then return to the 25 minute timer.</li>
          <li>Treating it as a race: the Pomodoro method rewards steady blocks, not cramming extra sessions into a day.</li>
          <li>Not counting: the session tally is how you learn how many blocks a task really needs.</li>
        </ul>
      </Section>

      <Section wide id="related-heading" title="Related Timers">
        <p className={p}>
          For a single countdown, use the <Link href="/countdown-timer" className={link}>countdown timer</Link>. To measure how long a task
          actually takes, the <Link href="/stopwatch" className={link}>stopwatch</Link> records laps. A study timer pomodoro routine plus a
          stopwatch log is a quick way to plan tomorrow&apos;s blocks.
        </p>
      </Section>
    </div>
  )
}
