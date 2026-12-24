import type { ComponentType } from 'react'
import { RingLightGuide } from '@/components/home/ring-light-guide'
import { StopwatchGuide } from '@/components/home/stopwatch-guide'
import { RefreshRateGuide } from '@/components/home/refresh-rate-guide'
import { DeadPixelGuide } from '@/components/home/dead-pixel-guide'
import { TouchScreenGuide } from '@/components/home/touch-screen-guide'
import { MonitorGhostingGuide } from '@/components/home/monitor-ghosting-guide'
import { MonitorTestGuide } from '@/components/home/monitor-test-guide'
import { ScreenBurnInGuide } from '@/components/home/screen-burn-in-guide'
import { ScreenResolutionGuide } from '@/components/home/screen-resolution-guide'
import { ScreenColorGuide } from '@/components/home/screen-color-guide'
import { FrameRateGuide } from '@/components/home/frame-rate-guide'
import { OledGrayGuide } from '@/components/home/oled-gray-guide'
import { OledBurnInGuide } from '@/components/home/oled-burn-in-guide'
import { WhiteNoiseGuide } from '@/components/home/white-noise-guide'
import { BrownNoiseGuide } from '@/components/home/brown-noise-guide'
import { PinkNoiseGuide } from '@/components/home/pink-noise-guide'
import { MatrixScreenGuide } from '@/components/home/matrix-screen-guide'
import { MotivationalQuotesGuide } from '@/components/home/motivational-quotes-guide'
import { FakeTeamsMeetingGuide } from '@/components/home/fake-teams-meeting-guide'
import { FakeGoogleMeetGuide } from '@/components/home/fake-google-meet-guide'
import { FakeUbuntuUpdateGuide } from '@/components/home/fake-ubuntu-update-guide'
import { FakeAndroidUpdateGuide } from '@/components/home/fake-android-update-guide'
import { FakeWindowsXpUpdateGuide } from '@/components/home/fake-windows-xp-update-guide'
import { FakeChromebookUpdateGuide } from '@/components/home/fake-chromebook-update-guide'
import { FakeRadarScreenGuide } from '@/components/home/fake-radar-screen-guide'
import { HackedScreenGuide } from '@/components/home/hacked-screen-guide'
import { HackerTyperGuide } from '@/components/home/hacker-typer-guide'
import { NoSignalGuide } from '@/components/home/no-signal-guide'
import { ContrastCheckerGuide } from '@/components/home/contrast-checker-guide'

type Faq = { question: string; answer: string }

/** More keyword-led tool guides (merged into TOOL_KEYWORD_GUIDES). */
export const MORE_KEYWORD_GUIDES: Record<string, { Guide: ComponentType; faqs: Faq[] }> = {
  'fake-teams-meeting': {
    Guide: FakeTeamsMeetingGuide,
    faqs: [
      {
        question: 'Does It Connect to a Real Call?',
        answer:
          'No. The fake Teams meeting is a picture of a call drawn in your browser. Nobody can see or hear you, and nothing connects to Teams or your account.',
      },
      {
        question: 'Is My Camera Recorded or Uploaded?',
        answer:
          'No. Your camera, in the settings, shows your camera only on your own screen, inside your tile. Nothing is recorded or sent anywhere, and the microphone is never used.',
      },
      {
        question: 'Can I Change the Meeting Name?',
        answer:
          'Yes. Type a Meeting Title of up to 40 characters in the settings; it appears in the top bar of the fake Teams meeting.',
      },
      {
        question: 'Does the Timer Really Count Up?',
        answer: 'Yes. It starts at 00:00 when the page opens and counts up every second, like a real call that is under way.',
      },
      {
        question: 'Is This Affiliated With Microsoft?',
        answer:
          'No. This is an independent, entertainment-only simulation and is not affiliated with, endorsed by or sponsored by Microsoft. Product names belong to their owners.',
      },
    ],
  },
  'fake-google-meet': {
    Guide: FakeGoogleMeetGuide,
    faqs: [
      {
        question: 'Does It Connect to a Real Call?',
        answer: 'No. The fake Google Meet screen is a picture of a call drawn in your browser. Nobody can see or hear you, and nothing connects to Google or your account.',
      },
      {
        question: 'Is My Camera Recorded or Uploaded?',
        answer: 'No. Your camera, in the settings, shows your camera only on your own screen, inside your tile. Nothing is recorded or sent anywhere, and the microphone is never used.',
      },
      {
        question: 'Can I Change the Meeting Name?',
        answer: 'Yes. Type a Meeting Title in the settings; it appears in the bottom bar next to the time and meeting code.',
      },
      {
        question: 'Is the Meeting Code Real?',
        answer: 'No. "abc-defg-hij" is placeholder text. Nobody can join with it.',
      },
      {
        question: 'Is This Affiliated With Google?',
        answer: 'No. This is an independent, entertainment-only simulation and is not affiliated with, endorsed by or sponsored by Google. Product names belong to their owners.',
      },
    ],
  },
  'fake-ubuntu-update': {
    Guide: FakeUbuntuUpdateGuide,
    faqs: [
      {
        question: 'Is It a Real Update?',
        answer: 'No. The fake Ubuntu update is an animation in a normal browser tab. It installs nothing, changes nothing and asks for no information. Press Esc to exit at any time.',
      },
      {
        question: 'Does It Show Real Terminal Commands?',
        answer: 'No. It shows the graphical update splash with a percentage, not terminal output. For scrolling code, use the hacker typer.',
      },
      {
        question: 'Does the Progress Ever Finish?',
        answer: 'It reaches 100%, holds for three seconds and then starts again from your Start at value, so the update never really ends. Press Pause to freeze it at any point.',
      },
      {
        question: 'Is This Affiliated With Canonical?',
        answer: 'No. This is an independent, entertainment-only simulation and is not affiliated with, endorsed by or sponsored by Canonical. Product names belong to their owners.',
      },
      {
        question: 'How Do I Exit?',
        answer: 'Press Esc, or move the mouse or tap the screen to reveal the close button. Closing the tab also works.',
      },
    ],
  },
  'fake-android-update': {
    Guide: FakeAndroidUpdateGuide,
    faqs: [
      {
        question: 'Will It Change My Phone?',
        answer:
          'No. The fake Android update screen is a web page in fullscreen. Nothing is downloaded or installed, and a tap on the exit button or the back gesture takes you straight out.',
      },
      {
        question: 'Does the Update Ever Finish?',
        answer:
          'Only for a moment. It holds at 100% for three seconds, then starts again from your Start at value, so it can run as long as the prank needs.',
      },
      {
        question: 'Does It Work on an iPhone?',
        answer:
          'Yes, but Safari on iPhone does not allow true fullscreen, so the screen fills the browser window instead. It looks most convincing on an Android phone or tablet.',
      },
      {
        question: 'Do I Need to Install an App?',
        answer:
          'No. Open the page in your phone’s browser and tap Fullscreen. There is nothing to download and no permissions to grant.',
      },
      {
        question: 'Is This Affiliated With Google?',
        answer:
          'No. This is an independent, entertainment-only simulation and is not affiliated with, endorsed by or sponsored by Google or any phone maker. Product names belong to their owners.',
      },
    ],
  },
  'fake-windows-xp-update': {
    Guide: FakeWindowsXpUpdateGuide,
    faqs: [
      {
        question: 'Is It Safe to Use?',
        answer:
          'Yes. The fake Windows XP update is a web page shown in fullscreen. Nothing is installed or changed, and pressing Esc ends it.',
      },
      {
        question: 'Can I Show a Crash Screen Too?',
        answer:
          'Yes. Press Trigger BSOD Prank to switch to a blue error screen, and Restore Update to go back.',
      },
      {
        question: 'How Do I Make the Update Slower?',
        answer:
          'Open More and set Update Speed to 1. At 10 it races through all 18 updates.',
      },
      {
        question: 'Why Does It Stay on 18 of 18?',
        answer:
          'Near the end the count holds on the last update for a while, like a real install finishing up, then the fake Windows XP update starts again from 1.',
      },
      {
        question: 'Is This Affiliated With Microsoft?',
        answer:
          'No. This is an independent, entertainment-only simulation and is not affiliated with, endorsed by or sponsored by Microsoft. Product names belong to their owners.',
      },
    ],
  },
  'fake-radar-screen': {
    Guide: FakeRadarScreenGuide,
    faqs: [
      {
        question: 'Does It Show Real Radar or Aircraft Data?',
        answer: 'No. Every contact on this fake radar is randomly generated in your browser. It is for entertainment and props only.',
      },
      {
        question: 'Why Do the Blips Fade?',
        answer:
          'Classic radar screens used phosphor that glowed after the beam passed and then dimmed. The fade copies that afterglow, and each blip relights when the sweep comes round again.',
      },
      {
        question: 'Can I Add a Sonar Ping?',
        answer: 'Yes. Turn on Ping sound and a short tone plays each time the sweep hits a contact. It is off until you turn it on.',
      },
      {
        question: 'Is the Clock Real?',
        answer: 'Yes. The readout in the corner shows the current time in UTC and ticks live. The bearing, range and contacts are simulated.',
      },
      {
        question: 'How Do I Exit Fullscreen?',
        answer: 'Press Esc on a computer. On a phone or tablet, tap the screen to bring back the exit button.',
      },
    ],
  },
  'fake-chrome-os-update': {
    Guide: FakeChromebookUpdateGuide,
    faqs: [
      {
        question: 'Can I Use It on a School Chromebook?',
        answer:
          'The fake Chromebook update runs in the browser like any website and changes nothing, but follow your school’s rules and keep it for harmless fun.',
      },
      {
        question: 'Is It a ChromeOS Simulator or Emulator?',
        answer:
          'No. It only shows a fake update screen. It does not run ChromeOS or any apps.',
      },
      {
        question: 'Does It Need an Extension or App?',
        answer:
          'No. Open the page in the browser and press Fullscreen. There is nothing to install and no admin rights are needed.',
      },
      {
        question: 'How Do I Exit?',
        answer:
          'Press Esc. The fake Chromebook update leaves fullscreen and the page comes back.',
      },
      {
        question: 'Is This Affiliated With Google?',
        answer:
          'No. This is an independent, entertainment-only simulation and is not affiliated with, endorsed by or sponsored by Google. Product names belong to their owners.',
      },
    ],
  },
  'white-noise-generator': {
    Guide: WhiteNoiseGuide,
    faqs: [
      {
        question: 'Is this white noise free?',
        answer:
          'Yes. It is free with no sign-up, no download and no ads in the sound, and it plays for as long as you like.',
      },
      {
        question: 'Can I play white noise all night?',
        answer:
          'Yes. Leave the sleep timer Off and keep the tab open with your device plugged in. Choose the Dark visual so the screen gives off almost no light.',
      },
      {
        question: 'Does white noise work on my phone?',
        answer:
          'Yes. It runs in the browser on Android and iPhone. Press Start Noise; if you hear nothing, check that the phone is not on silent.',
      },
    ],
  },
  'brown-noise-generator': {
    Guide: BrownNoiseGuide,
    faqs: [
      {
        question: 'Is this brown noise free with no ads?',
        answer:
          'Yes. It is free with no sign-up, and no ads interrupt the sound. It plays until you stop it or the sleep timer ends.',
      },
      {
        question: 'Can I set brown noise for 30 minutes?',
        answer:
          'Yes. Choose 30 in the sleep timer (or 15, 60 or 90 minutes). The sound fades out gently at the end.',
      },
      {
        question: 'Is brown noise better than white noise for sleep?',
        answer:
          'Many people find brown noise easier to sleep to because it is deeper and has no hiss. Try both and keep the one you find most relaxing.',
      },
    ],
  },
  'pink-noise-generator': {
    Guide: PinkNoiseGuide,
    faqs: [
      {
        question: 'What does pink noise sound like?',
        answer:
          'Like steady rain, wind through trees or ocean waves: softer and deeper than the hiss of white noise.',
      },
      {
        question: 'Can I play pink noise for 10 hours?',
        answer:
          'Yes. Leave the sleep timer Off and it keeps playing until you stop it. Keep the device plugged in for long sessions.',
      },
      {
        question: 'Is pink noise good for sleep?',
        answer:
          'Many people sleep better with it because it masks sudden noises gently, and some studies link it to deeper sleep. Keep the volume low.',
      },
    ],
  },
  'matrix-screensaver': {
    Guide: MatrixScreenGuide,
    faqs: [
      {
        question: 'Can I Set It as My Computer’s Screen Saver?',
        answer:
          'No. The Matrix screensaver runs in the browser, so it can’t replace the screen saver in Windows or macOS settings. Open it in fullscreen whenever you want the rain.',
      },
      {
        question: 'Can I Change the Matrix Rain Color?',
        answer: 'Yes. Choose Green, Blue, Red or Gold under the screen. Open More for characters, speed, density and character size.',
      },
      {
        question: 'Which Characters Appear?',
        answer:
          'By default the rain uses half-width Japanese katakana mixed with digits and symbols. Switch Characters to Binary for 0s and 1s, or Alphanumeric for letters and numbers.',
      },
      {
        question: 'How Do I Exit Fullscreen?',
        answer: 'Press Esc, or double-click the screen.',
      },
    ],
  },
  'motivational-quote-screensaver': {
    Guide: MotivationalQuotesGuide,
    faqs: [
      {
        question: 'How Often Do the Quotes Change?',
        answer: 'Every 12 seconds by default. Open More and set Seconds per quote anywhere from 5 to 60, or press Pause to keep one on screen.',
      },
      {
        question: 'Can I Save a Quote as a Wallpaper?',
        answer:
          'There is no download, but you can pause the quote screensaver on a line in fullscreen and take a screenshot to use as a phone wallpaper or lock screen.',
      },
      {
        question: 'Can I Show a Clock With the Quotes?',
        answer: 'Yes. Turn on Show Clock in More and the time appears in the bottom-right corner.',
      },
      {
        question: 'Why Does My Screen Go Dark After a While?',
        answer:
          'The motivational quotes screensaver doesn’t stop your device from sleeping. Set the screen timeout to never or the longest option, and keep the device plugged in.',
      },
      {
        question: 'Can I Add My Own Quotes?',
        answer: 'Not yet. It cycles through a fixed set of 30 classic quotes and proverbs.',
      },
    ],
  },
  'oled-burn-in-test': {
    Guide: OledBurnInGuide,
    faqs: [
      {
        question: 'How Long Does Wear Take?',
        answer:
          'Usually thousands of hours of the same static image at high brightness. Normal, varied use rarely causes it within the first few years; a fixed logo or taskbar shown for many hours a day can do it sooner.',
      },
      {
        question: 'Can This Test Fix It?',
        answer:
          'No. It only shows the shapes. Worn pixels are permanent; your display’s pixel refresh can make them less visible. Temporary image retention fades on its own.',
      },
      {
        question: 'Is It Wear or Retention?',
        answer:
          'Play varied content for an hour, then run the OLED burn-in test again. A shape that fades was image retention; one that stays the same is permanent pixel wear.',
      },
      {
        question: 'Does QLED Get It Too?',
        answer:
          'QLED is an LCD with a backlight, so true pixel wear is very rare. A ghost image on a QLED is almost always image retention, which fades.',
      },
      {
        question: 'Can I Run It on My Phone?',
        answer:
          'Yes. Open it in your phone browser, turn brightness up, press Start test and tap through the colors. Look at the status bar, navigation bar and keyboard areas first.',
      },
    ],
  },
  'ring-light': {
    Guide: RingLightGuide,
    faqs: [
      {
        question: 'Can a Screen Replace an LED Light?',
        answer:
          'For video calls, selfies and makeup, a bright screen works surprisingly well. A real LED light is brighter and better for filming in a dark room or from far away.',
      },
      {
        question: 'Does It Work on My Phone?',
        answer: 'Yes. Open the ring light online on a phone or tablet, turn the brightness up and double-tap for fullscreen, then point the screen at your face.',
      },
      {
        question: 'Which Color Is Best for Makeup?',
        answer: 'White at full brightness, so colors look true. Open More and set Color temperature between 2700 K (warm) and 6500 K (cool) to match your room.',
      },
      {
        question: 'Why Is the Middle Dark?',
        answer: 'That gap is what makes the round catchlight in your eyes. Turn on Fill center under More if you want the whole circle to glow instead.',
      },
      {
        question: 'Can I Use It on the Same Screen as My Call?',
        answer: 'It works best on a second device facing you. On one screen, put the browser window beside your call window rather than in fullscreen, so you can still see the meeting.',
      },
    ],
  },
  stopwatch: {
    Guide: StopwatchGuide,
    faqs: [
      {
        question: 'How accurate is it?',
        answer:
          'It uses your browser’s high-precision clock and shows time to the hundredth of a second. If the tab goes to the background, the time is still correct when you return.',
      },
      {
        question: 'What are the keyboard shortcuts?',
        answer: 'Space starts and pauses, L records a lap and R resets to zero.',
      },
      {
        question: 'Can I save my laps?',
        answer: 'Yes. Press Copy Laps to copy every lap with its split and total time, then paste it into a spreadsheet, notes or a message.',
      },
    ],
  },
  'screen-refresh-rate-test': {
    Guide: RefreshRateGuide,
    faqs: [
      {
        question: 'How Accurate Is It?',
        answer:
          'Very close for most screens, so it answers “how many Hz is my monitor” reliably. The hz checker times hundreds of frames and rounds to the nearest common rate. Busy tabs, battery saving or a slow computer can make it read lower, so close other apps and press Measure again.',
      },
      {
        question: 'Why Does My 144 Hz Monitor Show 60 Hz?',
        answer:
          'The monitor refresh rate is probably set to 60 Hz. Choose the higher rate in your display settings and use a cable and port that support it, such as DisplayPort or a high-speed HDMI cable.',
      },
      {
        question: 'Does It Work on Phones?',
        answer: 'Yes. Open it in your phone’s browser. Turn off power-saving mode first, because it often limits the screen to a lower rate.',
      },
      {
        question: 'Why Does the Reading Jump Around?',
        answer: 'Many phones and some monitors change their Hz on the fly, dropping when nothing moves to save power. The Seen range shows the lowest and highest rates; scroll or move the mouse, then press Measure again.',
      },
      {
        question: 'Does the Cable Matter?',
        answer: 'Yes. Older or basic cables and ports may top out at 60 Hz at high resolutions. Use the cable that came with the monitor and the port its manual recommends for high refresh rates.',
      },
    ],
  },
  'dead-pixel-test': {
    Guide: DeadPixelGuide,
    faqs: [
      {
        question: 'How Long Does It Take?',
        answer: 'About a minute. Step through all 9 colors in fullscreen and look over the whole screen on each one.',
      },
      {
        question: 'Is One Faulty Pixel Normal?',
        answer:
          'It happens, and many makers only replace a screen after a set number of faulty pixels. Check the warranty policy for your monitor, laptop or phone.',
      },
      {
        question: 'What Is the Difference Between Dead and Stuck Pixels?',
        answer:
          'A dead one never lights up and looks black. A stuck pixel stays on one color, like red, green or blue, and can sometimes be fixed by flashing colors over it.',
      },
      {
        question: 'Can Dead Pixels Spread?',
        answer:
          'Usually not. A single dead dot tends to stay as it is. A cluster that grows over days often points to physical damage or a failing panel, which is worth a warranty claim.',
      },
      {
        question: 'Does It Work on OLED Screens?',
        answer:
          'Yes. The dead pixel test works on LCD, IPS, VA, OLED and mini-LED panels. On OLED, black is truly off, so stuck or hot pixels stand out clearly on the black field.',
      },
    ],
  },
  'touch-screen-test': {
    Guide: TouchScreenGuide,
    faqs: [
      {
        question: 'How do I test my touch screen for dead spots?',
        answer: 'Choose Dead zone grid and swipe over every square. Squares that stay dark after you touch them are dead spots.',
      },
      {
        question: 'Does the touch screen test work on iPhone?',
        answer: 'Yes. It works in Safari and other iPhone browsers, as well as on Android phones, tablets and touch-screen laptops.',
      },
      {
        question: 'How many touch points should my phone support?',
        answer: 'Most phones and tablets read 5 to 10 at once. Use Multi-touch and watch the Max count to see how many yours handles.',
      },
    ],
  },
  'monitor-ghosting-test': {
    Guide: MonitorGhostingGuide,
    faqs: [
      {
        question: 'Does every monitor show some ghosting?',
        answer:
          'Most LCD monitors show a little at high speeds. It is a problem when the trail is long at normal speeds or a bright halo appears. Then adjust overdrive and run the monitor ghosting test again.',
      },
      {
        question: 'Is ghosting the same as input lag?',
        answer: 'No. Ghosting is a visual trail from slow pixels; input lag is a delay between your mouse or controller and the screen. This test shows ghosting only.',
      },
      {
        question: 'Is this an anti-ghosting test for keyboards?',
        answer:
          'No. Keyboard anti-ghosting is about registering many keys pressed at once. This monitor ghosting test checks motion trails on your display.',
      },
    ],
  },
  'monitor-test': {
    Guide: MonitorTestGuide,
    faqs: [
      {
        question: 'Is the monitor test free and online?',
        answer: 'Yes. It runs in your browser on any monitor, laptop, TV or phone, with no download or sign-up.',
      },
      {
        question: 'How do I test a new monitor?',
        answer:
          'Run the monitor test patterns in fullscreen at native resolution, then the dead pixel test and the uniformity test. Doing this while you can still return it is the best time.',
      },
      {
        question: 'Can a monitor test calibrate my screen?',
        answer:
          'It helps you set brightness, contrast and gamma by eye. Accurate calibration needs a hardware colorimeter or your system’s calibration tool.',
      },
    ],
  },
  'screen-burn-in-test': {
    Guide: ScreenBurnInGuide,
    faqs: [
      {
        question: 'How Long Does It Take for a Screen to Burn In?',
        answer:
          'Usually hundreds or thousands of hours of the same static image, often at high brightness. LCD image retention can appear after a few hours but fades.',
      },
      {
        question: 'How Long Should I Run the Burn-In Fixer?',
        answer:
          'Start with 10 to 30 minutes, then run the screen burn-in test again. Repeat a few times; if nothing changes, the burn-in is likely permanent.',
      },
      {
        question: 'Can I Check for Burn-In on a Phone?',
        answer:
          'Yes. Open the screen burn-in test in your phone browser, turn the brightness up and double-tap for fullscreen. For OLED and AMOLED phones, also try the OLED burn-in test.',
      },
      {
        question: 'Is the Flashing Fixer Safe to Watch?',
        answer:
          'Color cycle and color noise flash quickly and can trigger photosensitive seizures. Choose White sweep, which doesn’t flash, and look away while any fixer runs.',
      },
    ],
  },
  'screen-resolution-test': {
    Guide: ScreenResolutionGuide,
    faqs: [
      {
        question: 'Why is my screen resolution lower than my monitor’s?',
        answer:
          'Display scaling. At 150% scaling, a 2560 × 1440 monitor reports 1707 × 960 to the browser. The Physical pixels reading multiplies by the pixel ratio to show the real count.',
      },
      {
        question: 'Is the screen resolution test accurate?',
        answer: 'It shows exactly what your browser reports. Keep zoom at 100% so the physical pixel count matches your display.',
      },
      {
        question: 'What should my resolution be?',
        answer: 'Your monitor’s native resolution, marked Recommended in Windows display settings. Anything else can look blurry.',
      },
    ],
  },
  'screen-color-test': {
    Guide: ScreenColorGuide,
    faqs: [
      {
        question: 'Is the screen color test free?',
        answer: 'Yes. It runs in your browser on any monitor, laptop, TV or phone, with no download or sign-up.',
      },
      {
        question: 'Why do colors look different on my phone and monitor?',
        answer:
          'Screens differ in panel type, color mode and calibration. Run the screen color test on both with night mode off and compare the RGB ramps.',
      },
      {
        question: 'Can a color test fix my screen colors?',
        answer: 'No, it shows problems. Fix tints with your display’s color temperature or picture mode, or your system’s calibration tool.',
      },
    ],
  },
  'frame-rate-test': {
    Guide: FrameRateGuide,
    faqs: [
      {
        question: 'Why Does It Show 60 on My 144 Hz Monitor?',
        answer:
          'The monitor is probably set to 60 Hz, the cable can’t carry more, or the laptop is saving power. Check your display settings, then run the FPS test again.',
      },
      {
        question: 'Can the Human Eye See More Than 60 FPS?',
        answer: 'Yes. Most people notice smoother motion at 120 FPS and beyond. On a high refresh rate screen, switch to Compare and set it to 60 vs 120 FPS.',
      },
      {
        question: 'How Do I Check My Monitor for Skipped Frames?',
        answer:
          'Switch the test to Skipping and take a photo at about 1/10 second. One square lights per frame, so the frame skipping test should show an unbroken run of lit squares; any gap is a frame your screen missed.',
      },
      {
        question: 'Does It Work on Phones?',
        answer: 'Yes. Open the FPS test in your phone browser and double-tap for fullscreen. Phones with 90 or 120 Hz screens show a smoother max lane.',
      },
      {
        question: 'Why Does My Reading Jump Around?',
        answer: 'Busy tabs, power saving and variable refresh rate screens can all change how many frames the browser draws. Close other tabs, plug in and wait a few seconds for it to settle.',
      },
      {
        question: 'Can It Measure FPS in My Games?',
        answer: 'No. It only measures frames in the browser tab. Use an in-game counter or a game overlay to see FPS while you play.',
      },
    ],
  },
  'oled-gray-test': {
    Guide: OledGrayGuide,
    faqs: [
      {
        question: 'Is Some Mura Normal on an OLED?',
        answer: 'Yes. Faint patches on the 1% to 5% fields are common. It is only a problem if you notice it in normal movies and games.',
      },
      {
        question: 'Does It Work on LCD Screens?',
        answer: 'Yes, but on an LCD this OLED grey test mostly shows backlight glow and bleed on dark gray. For those, the screen uniformity test is a better fit.',
      },
      {
        question: 'How Do I Spot Dirty Screen Effect?',
        answer: 'Open the 5% or 10% field in fullscreen and look slowly across the screen. It is the quickest way to check your OLED for dirty screen effect: smudges that stay in place while your eyes move are DSE.',
      },
      {
        question: 'What Brightness Should I Use?',
        answer: 'Medium brightness in a dark room. Very high brightness can hide near-black problems, and very low can exaggerate them.',
      },
      {
        question: 'Why Do the First Ramp Steps Look Black?',
        answer: 'Usually the brightness or black-level setting is too low, which crushes the darkest tones. Raise it a step or two, or switch to a standard picture mode, and check again.',
      },
      {
        question: 'Can It Fix Banding or Mura?',
        answer: 'No. The OLED test only shows the problem. Some OLED TVs and monitors have a panel refresh or pixel cleaning option in their settings; check the manual before running it, and contact the seller if a fault is visible in normal use.',
      },
    ],
  },
  'hacker-typer': {
    Guide: HackerTyperGuide,
    faqs: [
      {
        question: 'Does It Actually Hack Anything?',
        answer:
          'No. It only shows pre-written fake code on your own screen. It runs no commands, connects to no network and touches no files.',
      },
      {
        question: 'How Do I Get Access Granted?',
        answer:
          'Start typing, then press Alt three times in a row, or Caps Lock three times for Access Denied. The buttons in the settings do the same. Esc or any typing key closes it.',
      },
      {
        question: 'Does It Work on Phones?',
        answer:
          'Yes. Tap the terminal again and again and more code appears with each tap.',
      },
      {
        question: 'Can I Change the Color or Typing Speed?',
        answer:
          'Yes. In the settings, pick a text color and set Characters per key from 1 to 12.',
      },
      {
        question: 'Why Doesn’t the F Key Open Fullscreen?',
        answer:
          'Because every key types code here. Use the Go fullscreen button instead, and press Esc to leave.',
      },
      {
        question: 'Is It Safe to Use at School or Work?',
        answer:
          'Yes. It installs nothing and sends nothing; it is just text in a browser tab. Follow your school or workplace rules about pranks, and keep it light.',
      },
    ],
  },
  'hacked-screen': {
    Guide: HackedScreenGuide,
    faqs: [
      {
        question: 'Is It Safe for My Computer?',
        answer: 'Yes. The hacked screen prank is a web page that only shows animations. It installs nothing and does not touch files, the webcam or the network.',
      },
      {
        question: 'How Do I Close It?',
        answer: 'Press Esc to leave fullscreen, then close the tab.',
      },
      {
        question: 'Does It Work on Phones?',
        answer: 'Yes. Open it in a phone browser and double-tap for fullscreen. The siren needs a tap first, as phones block sound until you interact.',
      },
      {
        question: 'Can I Change the Message?',
        answer: 'Yes. Type your own headline in the settings, up to 24 characters, such as YOU HAVE BEEN HACKED for a classic you have been hacked screen. You can also hide the “just kidding” note there.',
      },
      {
        question: 'How Can I Tell a Prank From a Real Hack?',
        answer: 'A you have been hacked prank is one you or a friend opened, and it never asks for money or a phone call. A pop-up that appeared by itself and asks you to call, pay or install something is a scam: close the browser and do not respond.',
      },
    ],
  },
  'contrast-checker': {
    Guide: ContrastCheckerGuide,
    faqs: [
      {
        question: 'What Is a Good Contrast Ratio?',
        answer: 'At least 4.5:1 for normal text and 3:1 for large text and UI components (WCAG AA). 7:1 or more is excellent and meets AAA.',
      },
      {
        question: 'Do the Contrast Results Follow WCAG 2.2?',
        answer: 'Yes. The contrast rules and formula are the same in WCAG 2.0, 2.1 and 2.2, so the color contrast checker results apply to all three.',
      },
      {
        question: 'Can I Check Colors With Transparency?',
        answer: 'Not directly. Enter the final color you see on screen, after any transparency is blended with the background.',
      },
      {
        question: 'Why Did My 4.5:1 Color Pair Fail AA?',
        answer: 'The ratio is rounded down, so a pair at 4.496:1 shows as 4.49:1 and fails AA. Nudge the text color darker or lighter, or press the suggested color.',
      },
      {
        question: 'Does the Suggested Color Change My Background?',
        answer: 'No. The color contrast checker only adjusts the text color, keeping its hue and saturation. Press Swap first if you want to adjust the other color.',
      },
    ],
  },
  'no-signal-screen': {
    Guide: NoSignalGuide,
    faqs: [
      {
        question: 'How Do I Show It on My TV?',
        answer: 'Open the no signal screen in your TV’s browser, or cast or plug in a laptop, then press F or Go fullscreen. It is the easiest way to show color bars on any TV.',
      },
      {
        question: 'Is It Safe to Leave On?',
        answer: 'For an evening, yes. Like any still image, it can leave faint temporary marks on some OLED TVs if it stays on for many hours, so turn it off when the party or shoot ends.',
      },
      {
        question: 'Can I Change the Message?',
        answer: 'Yes. In the settings, type your own message (up to 24 characters) and input name (up to 16), such as HDMI 2 or AV.',
      },
      {
        question: 'What Is the Beep With the Bars?',
        answer:
          'A steady 1 kHz test tone that broadcasters played with test patterns to line up audio levels. Turn it on with the 1 kHz tone switch.',
      },
      {
        question: 'Can I Calibrate My TV With This?',
        answer:
          'Not accurately. The SMPTE color bars here are drawn by the browser for the look, without the reference signals a proper calibration pattern needs.',
      },
    ],
  },
}
