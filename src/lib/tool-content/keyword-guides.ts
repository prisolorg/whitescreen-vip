import type { ComponentType } from 'react'
import { MORE_KEYWORD_GUIDES } from '@/lib/tool-content/keyword-guides-more'
import { BrokenScreenGuide } from '@/components/home/broken-screen-guide'
import { DvdScreensaverGuide } from '@/components/home/dvd-screensaver-guide'
import { FakeZoomMeetingGuide } from '@/components/home/fake-zoom-meeting-guide'
import { FakeWindowsUpdateGuide } from '@/components/home/fake-windows-update-guide'
import { FakeBsodGuide } from '@/components/home/fake-bsod-guide'
import { FakeWindows11UpdateGuide } from '@/components/home/fake-windows-11-update-guide'
import { FakeMacUpdateGuide } from '@/components/home/fake-mac-update-guide'
import { PomodoroTimerGuide } from '@/components/home/pomodoro-timer-guide'
import { FlipClockGuide } from '@/components/home/flip-clock-guide'
import { ZoomLightingGuide } from '@/components/home/zoom-lighting-guide'
import { CountdownTimerGuide } from '@/components/home/countdown-timer-guide'
import { NewYearCountdownGuide } from '@/components/home/new-year-countdown-guide'

type Faq = { question: string; answer: string }

/**
 * Tool pages with keyword-led English content. The guide replaces the generic About, How-to and Common uses
 * sections, and these FAQs replace the generic ones (other languages keep their translated content).
 */
export const TOOL_KEYWORD_GUIDES: Record<string, { Guide: ComponentType; faqs: Faq[] }> = {
  'dvd-screensaver': {
    Guide: DvdScreensaverGuide,
    faqs: [
      {
        question: 'Is This the Official DVD Logo?',
        answer:
          'No. The DVD screensaver draws a DVD-style logo in your browser and is not affiliated with the DVD Format/Logo Licensing Corporation, which owns the DVD Video logo.',
      },
      {
        question: 'Why Does the Logo Change Color?',
        answer:
          'Like the classic DVD player screensaver, the logo picks a new color from a set of ten every time it touches an edge, and it never repeats the same color twice in a row.',
      },
      {
        question: 'Can I Set It as My Computer’s Screensaver?',
        answer:
          'It runs in your browser instead of installing as a system screensaver. Open it fullscreen whenever your computer is idle; your system’s own screensaver and sleep settings still apply.',
      },
      {
        question: 'How Often Does It Hit a Corner?',
        answer:
          'It depends on the screen shape, the logo size and the starting point. Some sizes give frequent corner hits, others very few. Change the logo size or resize the window for a new path.',
      },
      {
        question: 'Does It Work on a Smart TV?',
        answer:
          'Yes. Open the page in your TV’s web browser, or cast a browser tab from your computer or phone, then go fullscreen.',
      },
    ],
  },
  'broken-screen': {
    Guide: BrokenScreenGuide,
    faqs: [
      {
        question: 'Can It Damage My Screen?',
        answer: 'No. The cracks are only an image drawn in your browser. Press Esc or close the tab and the display is back to normal.',
      },
      {
        question: 'Does It Work on a Chromebook?',
        answer:
          'Yes. This screen prank runs online in any modern browser, including Chromebooks, Windows and Mac computers, phones, tablets and smart TVs. Nothing is installed.',
      },
      {
        question: 'Why Do My First Cracks Disappear?',
        answer: 'Only the latest eight impacts stay on screen, so the oldest one fades out as you add more. Switching the crack style also clears them.',
      },
      {
        question: 'How Do I Play This Prank Responsibly?',
        answer: 'Keep it short, choose someone who will laugh, never use it to get money or information, and reveal the joke right away.',
      },
    ],
  },
  'fake-zoom-meeting': {
    Guide: FakeZoomMeetingGuide,
    faqs: [
      {
        question: 'Is It Connected to Zoom?',
        answer:
          'No. The fake Zoom meeting is an independent simulation and is not affiliated with Zoom Video Communications. Nobody can join, and nothing is sent anywhere.',
      },
      {
        question: 'Does It Use My Camera?',
        answer:
          'Only if you turn on Your camera. Your video appears in your own tile and never leaves your device; nothing is recorded or uploaded. The microphone is never used.',
      },
      {
        question: 'Does It Have Audio?',
        answer: 'No, it is silent. For a fake meeting video, add sound or chatter in your video editor.',
      },
      {
        question: 'Why Does It Say Recording?',
        answer: 'The Recording badge is part of the look, to make the call feel real, and Show recording in the settings hides it. Nothing is being recorded: the page never captures your screen, camera or microphone.',
      },
      {
        question: 'Can I Change the Meeting Title?',
        answer: 'Yes. Type up to 40 characters in the Meeting Title box in the settings. On a phone the title is hidden to save space, so check it on a larger screen.',
      },
    ],
  },
  'fake-windows-update-screen': {
    Guide: FakeWindowsUpdateGuide,
    faqs: [
      {
        question: 'Can It Harm My Computer?',
        answer: 'No. It is only a page in your browser. Nothing is installed or changed, and pressing Esc or closing the tab ends it.',
      },
      {
        question: 'Which Windows Versions Are Included?',
        answer: 'The fake Windows update screen has five looks: Windows 11, Windows 10, Windows 7, XP setup and XP boot. Switch between them under Windows version in the settings card.',
      },
      {
        question: 'Can I Make the Update Look Stuck?',
        answer: 'Yes. Press Pause and the percentage stops where it is, or set a long Update time, up to 120 minutes, so it barely moves.',
      },
      {
        question: 'Does the Percentage Ever Reach 100%?',
        answer: 'It does. It holds at 100% for three seconds, then starts again from your Start at value, so the update never really ends. Press Esc whenever you want to stop.',
      },
      {
        question: 'Does It Work on a Mac or Chromebook?',
        answer: 'Yes. It is a fake loading screen that runs in any modern browser, so you can show a fake Windows update on a Mac, Chromebook or tablet too.',
      },
      {
        question: 'Is This Affiliated With Microsoft?',
        answer: 'No. This is an independent, entertainment-only simulation and is not affiliated with, endorsed by or sponsored by Microsoft. Product names belong to their owners.',
      },
    ],
  },
  'fake-blue-screen-of-death': {
    Guide: FakeBsodGuide,
    faqs: [
      {
        question: 'Can It Harm My Computer?',
        answer: 'No. The fake blue screen of death is an image in your browser. Your computer keeps running normally, and pressing Esc or closing the tab ends it.',
      },
      {
        question: 'Why Is the Crash Screen Black Now?',
        answer: 'Newer Windows 11 releases show a black screen of death instead of blue. Choose Black (new) under Style for that look.',
      },
      {
        question: 'Can I Change the Stop Code?',
        answer: 'Yes. Under Stop code, pick one of eight codes, such as CRITICAL_PROCESS_DIED or MEMORY_MANAGEMENT. It updates on the screen straight away.',
      },
      {
        question: 'Does the QR Code Work?',
        answer: 'No. It is a decorative block of squares that only looks like a QR code, so scanning it does nothing.',
      },
      {
        question: 'What Happens When It Reaches 100%?',
        answer: 'The counter stays on 100% complete, as if the PC is about to restart. Press Restart counter to run it again from 0%.',
      },
    ],
  },
  'fake-windows-11-update': {
    Guide: FakeWindows11UpdateGuide,
    faqs: [
      {
        question: 'Is It a Real Update?',
        answer: 'No. The fake Windows 11 update is a page in your browser that looks like the update screen. Nothing is installed, and Esc or closing the tab ends it.',
      },
      {
        question: 'How Long Does It Take?',
        answer: 'It never finishes: the percentage restarts after 100%. Use Pause to hold it on one number, or open More to change the speed.',
      },
      {
        question: 'Can I Run It on a Mac or Chromebook?',
        answer: 'Yes. It runs in any modern browser, so the fake Windows 11 update works on Macs, Chromebooks, tablets and phones too.',
      },
      {
        question: 'How Is It Different From the Windows 10 Version?',
        answer: 'Windows 11 shows a thin spinning ring with the percentage on its own line. The Windows 10 screen uses six spinning dots with the percentage inside the sentence.',
      },
    ],
  },
  'fake-mac-update': {
    Guide: FakeMacUpdateGuide,
    faqs: [
      {
        question: 'Is It a Real Update?',
        answer: 'No. The fake Mac update screen is an animation in a normal browser tab. It installs nothing, changes nothing and asks for no information. Press Esc to exit at any time.',
      },
      {
        question: 'Can It Run for Hours?',
        answer: 'Yes. Set Update time to 120 minutes under More. When the bar fills, the screen restarts and a new install begins, so it keeps going until you press Esc.',
      },
      {
        question: 'Why Does the Progress Bar Stop Moving?',
        answer: 'On purpose. Real macOS installs speed up and stall, so this one pauses for a while, then jumps ahead. Each run uses a different pattern.',
      },
      {
        question: 'Can I Hide the Time Remaining?',
        answer: 'Yes. Turn off Time remaining under More and only the logo and progress bar stay on screen.',
      },
      {
        question: 'Is This Affiliated With Apple?',
        answer: 'No. This is an independent, entertainment-only simulation and is not affiliated with, endorsed by or sponsored by Apple. Product names belong to their owners.',
      },
    ],
  },
  'pomodoro-timer': {
    Guide: PomodoroTimerGuide,
    faqs: [
      {
        question: 'What Is Pomodoro?',
        answer:
          'A Pomodoro timer splits work into focused blocks, usually 25 minutes, with a short break after each one and a longer break after four. It follows the Pomodoro Technique by Francesco Cirillo.',
      },
      {
        question: 'How long is one pomodoro?',
        answer: 'Traditionally 25 minutes of focus followed by a 5-minute break. You can change both, for example to 50 and 10 minutes, under More.',
      },
      {
        question: 'Does It Work on My Phone?',
        answer: 'Yes. Open it in your phone’s browser and press Start. Keep the tab open so you hear the chime when a phase ends.',
      },
      {
        question: 'Is It Free?',
        answer: 'Yes. It is completely free, with no sign-up, no app and no ads in the timer itself.',
      },
    ],
  },
  'flip-clock-screensaver': {
    Guide: FlipClockGuide,
    faqs: [
      {
        question: 'Will It Keep My Screen On?',
        answer:
          'Not by itself. The page doesn’t block your device’s sleep timer, so set the screen timeout to never or the longest option and keep it plugged in.',
      },
      {
        question: 'Can I Show 12-Hour Time?',
        answer: 'Yes. Turn off 24-Hour Format and the clock switches to 12-hour time, with AM or PM in the corner of the hours card.',
      },
      {
        question: 'Can I Install It as a Windows or Mac Screensaver?',
        answer:
          'No. The flip clock screensaver runs in your browser rather than installing as a system screensaver. Open it in fullscreen on a spare screen, or whenever your computer is idle.',
      },
      {
        question: 'Which Time Zone Does the Clock Use?',
        answer: 'Your device’s own clock and time zone. To show another zone, change the time zone in your device settings.',
      },
    ],
  },
  'zoom-lighting': {
    Guide: ZoomLightingGuide,
    faqs: [
      {
        question: 'Can I Use It on the Same Laptop as My Call?',
        answer:
          'It works best on a second screen, tablet or phone placed behind your webcam, so the call stays visible. On a single laptop, a fullscreen Zoom lighting screen would cover your call window.',
      },
      {
        question: 'What Is the Best Color Temperature for Video Calls?',
        answer: 'For the best lighting for Zoom calls, Neutral (4500 K) suits most rooms. Choose Daylight (6500 K) to match window light, or Warm (3000 K) for a softer evening look.',
      },
      {
        question: 'Does It Work With Teams and Google Meet?',
        answer: 'Yes. The webcam lighting comes from your screen, not from the call app, so a Zoom lighting background on a second screen works with any video call, recording or livestream.',
      },
      {
        question: 'Will It Make My Glasses Glare?',
        answer: 'A very bright video call light close to your face can reflect in glasses. Lower the brightness, switch to Frame mode, or raise the screen a little above eye level.',
      },
      {
        question: 'Is It Free?',
        answer: 'Yes. It is free in any browser, with no app or sign-up.',
      },
    ],
  },
  'new-year-countdown': {
    Guide: NewYearCountdownGuide,
    faqs: [
      {
        question: 'Does the New Year countdown use my time zone?',
        answer:
          'Yes. It reads your device’s clock and time zone and counts to midnight where you are. To count to midnight somewhere else, choose a city such as Sydney, London or New York under Count to midnight in.',
      },
      {
        question: 'What happens at midnight?',
        answer:
          'The last 10 seconds fill the screen, then it shows Happy New Year with fireworks for two minutes. With Sound on you hear a tick each second and a chime at zero. Afterwards it starts counting to the next New Year.',
      },
      {
        question: 'Can I test it before the party?',
        answer:
          'Yes. Press Preview the ending to jump to 10 seconds before midnight and see the final countdown and fireworks. It goes back to the real time by itself.',
      },
      {
        question: 'Is the New Year countdown free?',
        answer: 'Yes. It runs free in any browser on a computer, phone, tablet or smart TV, with no app or sign-up.',
      },
    ],
  },
  'countdown-timer': {
    Guide: CountdownTimerGuide,
    faqs: [
      {
        question: 'What lengths can I count down?',
        answer:
          'Any length up to 99 hours, 59 minutes and 59 seconds. Pick 1, 5, 10, 15, 25, 45 or 60 minutes from the Timer menu, or click the hours, minutes and seconds on the screen and type your own time, then press Start.',
      },
      {
        question: 'Does it make a sound when time is up?',
        answer: 'Yes. A chime plays and the screen flashes red when time runs out. Turn the chime off under More for a silent countdown.',
      },
      {
        question: 'Can the countdown timer count down to a date?',
        answer:
          'Yes. Choose Count down to a date in the Timer menu, pick the date and time, add an event name if you like, and press Start. It shows the days, hours, minutes and seconds left, and remembers your countdown in this browser when you come back.',
      },
    ],
  },
  ...MORE_KEYWORD_GUIDES,
}
