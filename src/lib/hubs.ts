/**
 * Topic hub pages: one page per group of tools, linking every tool in the group with a short
 * answer-first introduction. They give each topic a page that can rank for the broad query
 * ("screen test", "online screensaver") and pass authority down to the individual tools.
 */
import type { LanguageCode } from './locale-routing'
import type { ToolCategoryId } from './tool-categories'
import { TOOLS, type Tool } from './tools'

export type Hub = {
  path: string
  /** The tool category the hub lists, or 'colors' for the solid color screens. */
  group: ToolCategoryId | 'colors'
  /** English H1: the plain keyword. */
  name: string
  metaTitle: string
  metaDescription: string
  /** Answer-first opening paragraph (English). */
  intro: string
  /** Longer explanation under the tool list (English). */
  details: { heading: string; text: string }[]
  faqs: { question: string; answer: string }[]
}

export const HUBS: Hub[] = [
  {
    path: '/color-screens',
    group: 'colors',
    name: 'Color Screens',
    metaTitle: 'Color Screens – Fullscreen Solid Colors in 1 Click (Free)',
    metaDescription:
      'Open a fullscreen white, black, red, green, blue or any solid color screen in one click. Test pixels, light a room or make a backdrop. Free.',
    intro:
      'Color screens fill your whole display with one solid color. Pick a color below, press F for fullscreen and every pixel shows exactly that color. They are used to find dead and stuck pixels, as a soft light source, as a chroma key backdrop and as a calm, distraction-free screen.',
    details: [
      {
        heading: 'Which color should I use?',
        text: 'Use white for light and cleaning, black to hide the screen or check backlight bleed, and pure red, green and blue to test each subpixel. Gray reveals uneven brightness, and warm orange or pink make gentle night and selfie lights.',
      },
      {
        heading: 'Exact color values',
        text: 'Every color screen uses an exact hex value (for example #FF0000 for red) so tests are reliable. You can still type any custom hex code and download any color as a PNG up to 8K.',
      },
    ],
    faqs: [
      {
        question: 'How do I make my whole screen one color?',
        answer: 'Open the color page and press F or click Fullscreen. Your browser hides its toolbars and shows only the color. Press Esc to exit.',
      },
      {
        question: 'Do color screens work on phones and TVs?',
        answer: 'Yes. They run in any modern browser, including Android, iPhone, smart TVs and game consoles. On iPhone Safari the color fills the browser window.',
      },
      {
        question: 'Can I download a solid color image?',
        answer: 'Yes. Every color page has a free PNG of that color, and the download panel makes any size from 720p to 8K.',
      },
    ],
  },
  {
    path: '/screen-tests',
    group: 'screen-tests',
    name: 'Screen Tests',
    metaTitle: 'Screen Tests – Check Your Monitor in Minutes (Free)',
    metaDescription:
      'Free online screen tests: dead pixels, refresh rate, ghosting, uniformity, burn-in, touch and color. Check any monitor, TV or phone in your browser.',
    intro:
      'Screen tests are fullscreen patterns and measurements that show how well your display works. Run them to find dead pixels, measure the real refresh rate in Hz, spot ghosting, backlight bleed and burn-in, check a touchscreen for dead zones and judge color, all in your browser with nothing to install. The simplest one is the [white screen](/): a single bright field that shows dust, dark dead pixels and uneven backlight.',
    details: [
      {
        heading: 'Which test should I run first?',
        text: 'On a new or second-hand display, start with the dead pixel test and the uniformity test: they catch the faults most often covered by a return or warranty. Gamers should add the refresh rate and ghosting tests; phone and tablet owners the touch screen test; OLED owners the burn-in tests.',
      },
      {
        heading: 'How accurate are browser tests?',
        text: 'Patterns are drawn with exact pixel values and timing comes from the browser’s frame clock, so results match what your screen really shows. They do not replace a hardware colorimeter for professional calibration.',
      },
    ],
    faqs: [
      {
        question: 'How do I test my monitor for problems?',
        answer: 'Clean the screen, then run the dead pixel test, the uniformity test in a dark room, and the refresh rate test. Together they take about five minutes.',
      },
      {
        question: 'Do these tests work on TVs and phones?',
        answer: 'Yes. Open the page in the device’s browser and go fullscreen. The touch screen test is made for phones and tablets.',
      },
      {
        question: 'Are the screen tests free?',
        answer: 'Yes. Every test is free, needs no sign-up and runs entirely on your device.',
      },
    ],
  },
  {
    path: '/screensavers',
    group: 'screensavers',
    name: 'Online Screensavers',
    metaTitle: 'Online Screensavers – Fullscreen in Your Browser (Free)',
    metaDescription:
      'Free online screensavers: Matrix digital rain, bouncing DVD logo, flip clock and motivational quotes. Run them fullscreen on any PC, TV or tablet.',
    intro:
      'Online screensavers run in your browser instead of being installed on your computer. Open one, go fullscreen and it plays on any device: a PC, Mac, Chromebook, smart TV or an old tablet on your desk. Choose the Matrix digital rain, the bouncing DVD logo, a retro flip clock or rotating motivational quotes.',
    details: [
      {
        heading: 'Why use a browser screensaver?',
        text: 'They work on devices that have no screensaver settings, such as smart TVs and Chromebooks, need no installation and keep the display awake while they run, which suits lobbies, desks and streams.',
      },
    ],
    faqs: [
      {
        question: 'Will an online screensaver stop my computer from sleeping?',
        answer: 'In fullscreen, supported browsers keep the screen awake with the Screen Wake Lock API, so the screensaver stays on until you exit.',
      },
      {
        question: 'Can I use these on a smart TV?',
        answer: 'Yes. Open the page in the TV’s browser and press the fullscreen button.',
      },
    ],
  },
  {
    path: '/prank-screens',
    group: 'fake-screens',
    name: 'Prank Screens',
    metaTitle: 'Prank Screens – Fake Update, BSOD & Meeting Screens (Free)',
    metaDescription:
      'Harmless prank screens: fake Windows and Mac updates, blue screen of death, broken and hacked screens and fake meetings. Fullscreen, free, nothing installed.',
    intro:
      'Prank screens are realistic fake displays that run in a browser tab: update screens for Windows, macOS, ChromeOS, Android and Ubuntu, a blue screen of death, cracked glass, a hacker typer, TV color bars and fake video calls. Open one, go fullscreen and press Esc when the joke is over. Nothing is installed, downloaded or changed on the device.',
    details: [
      {
        heading: 'Device-Matched Fakes',
        text: 'A believable joke matches the machine in front of you. Use the Windows 10, 11 or XP update on a PC, the Mac update on a MacBook, the ChromeOS update on a school laptop and the Android update on a phone. The fake blue screen of death suits any Windows computer, and the broken screen prank works best on a phone or tablet, where cracked glass is easy to believe.',
      },
      {
        heading: 'Fake Screen Setup',
        text: 'Open the page on the target device, press F or the fullscreen button, then step away. The cursor hides when the mouse is still, and most update screens let you slow the progress or pause it on one number. Moving the mouse or tapping brings back the exit button, and Esc ends it straight away.',
      },
      {
        heading: 'Pranks vs Scams',
        text: 'Keep it short, reveal the joke quickly and skip shared work machines or anyone with unsaved work. Never use a fake update, crash or hacked message to make someone pay, call a number or hand over access to a device: that is a scam, not a joke.',
      },
      {
        heading: 'Film Set Props',
        text: 'Film makers, streamers, teachers and escape room designers use these prank screens as props, because they look right on camera without touching a real system. The fake radar, hacked screen and TV color bars suit control rooms and sci-fi sets, and fake meeting screens fill a call scene without real participants.',
      },
    ],
    faqs: [
      {
        question: 'Can a Fake Screen Prank Harm My Computer or Phone?',
        answer: 'No. Prank screens are images and animations in a browser tab. They cannot install anything, read files or change settings.',
      },
      {
        question: 'How Do I Exit a Fake Update or Error Screen?',
        answer: 'Press Esc, or move the mouse or tap the screen to bring back the exit button. Closing the tab also works.',
      },
      {
        question: 'Do Screen Pranks Work on Phones and Smart TVs?',
        answer:
          'Yes. Every one of these prank screens runs in a modern browser. On an iPhone, Safari doesn’t allow true fullscreen, so the screen fills the browser window instead.',
      },
      {
        question: 'Are These Fake Screens Affiliated With Microsoft, Apple or Google?',
        answer: 'No. They are independent simulations made for jokes and props, and are not affiliated with any operating system or app maker.',
      },
    ],
  },
  {
    path: '/visual-effects',
    group: 'effects',
    name: 'Visual Effects',
    metaTitle: 'Visual Effects – Animated Noise, Color Cycles & Gradients (Free)',
    metaDescription:
      'Free fullscreen visual effects: animated pixel noise, a color changing screen and moving gradients. Runs in any browser on phones, computers and TVs.',
    intro:
      'Visual effects turn your screen into moving color: animated pixel noise, a screen that cycles through every color, and smooth gradients you design yourself. Each one runs fullscreen in the browser and works on phones, computers and TVs.',
    details: [
      {
        heading: 'Ambient color for any screen',
        text: 'Use the color changing screen for mood lighting or parties, a gradient as a moving backdrop, and visual noise for a retro TV look.',
      },
    ],
    faqs: [
      {
        question: 'Are flashing effects safe?',
        answer: 'Fast flicker can trigger seizures in people with photosensitive epilepsy. Lower the speed or choose a calm effect if you are sensitive.',
      },
      {
        question: 'Can I change the speed and colors?',
        answer: 'Yes. Each effect has its own controls, such as speed, colors or grain, and runs fullscreen with F.',
      },
    ],
  },
  {
    path: '/light-and-sound',
    group: 'light-sound',
    name: 'Light & Sound',
    metaTitle: 'Light & Sound – Ring Light, Video Call Light & Noise (Free)',
    metaDescription:
      'Free screen lights and sounds: an online ring light, Zoom lighting for video calls, and white, pink and brown noise generators with a sleep timer. No app.',
    intro:
      'Light and sound tools turn your screen and speakers into something useful: a ring light or soft key light for video calls and selfies, and white, pink or brown noise to help you focus or fall asleep. Everything runs in your browser, on phones, laptops and TVs. For plain bright light at your desk or on a call, the [white screen tool](/) turns the whole display into a soft light panel.',
    details: [
      {
        heading: 'Light your face, then set the mood',
        text: 'Use the ring light for a round catchlight and Zoom lighting for soft, adjustable light on calls. The noise generators mask background sound for study, work or sleep, and each has a sleep timer.',
      },
    ],
    faqs: [
      {
        question: 'Do the noise generators use data?',
        answer: 'No. The sound is generated on your device, so nothing is streamed.',
      },
      {
        question: 'Can a screen replace a real ring light?',
        answer: 'For video calls, selfies and makeup, a bright screen works well. A real LED light is brighter for filming in a dark room or from far away.',
      },
    ],
  },
  {
    path: '/online-timers',
    group: 'utilities',
    name: 'Online Timers',
    metaTitle: 'Online Timers – Big Fullscreen Timer & Stopwatch (Free)',
    metaDescription:
      'Free fullscreen online timers: countdown timer, Pomodoro timer and stopwatch with laps. Big digits you can read across a room. No app or sign-up.',
    intro:
      'Online timers show big, fullscreen digits you can read from across a room. Use the countdown timer for classes, meetings and exams, the Pomodoro timer for focused work in 25-minute blocks, and the stopwatch with laps for workouts and races. They keep accurate time even in background tabs.',
    details: [
      {
        heading: 'Accurate in the background',
        text: 'Every timer counts against your device clock rather than counting ticks, so it stays exact when the browser slows down hidden tabs, and the tab title shows the time left.',
      },
    ],
    faqs: [
      {
        question: 'Will the timer ring if the tab is in the background?',
        answer: 'Yes, as long as the tab stays open. The alarm or chime plays when time is up.',
      },
      {
        question: 'Can I show a timer on a projector or TV?',
        answer: 'Yes. Open it in the browser and press F for fullscreen.',
      },
    ],
  },
]

export const getHub = (path: string) => HUBS.find((hub) => hub.path === path)

/** The hub for a tool's category (color screens have their own hub). */
export const hubForTool = (tool: Tool) => HUBS.find((hub) => (tool.swatch ? hub.group === 'colors' : hub.group === tool.category))

export function hubTools(hub: Hub): Tool[] {
  return TOOLS.filter((tool) => (hub.group === 'colors' ? tool.swatch : tool.category === hub.group && !tool.swatch))
}

/** Localized hub name for the 'colors' hub; the others use the translated category name. */
export const COLOR_HUB_NAMES: Record<LanguageCode, [name: string, description: string]> = {
  en: ['Color Screens', 'Fullscreen solid colors for pixel tests, lighting and backdrops.'],
  es: ['Pantallas de colores', 'Colores sólidos a pantalla completa para probar píxeles, iluminar y usar de fondo.'],
  'pt-br': ['Telas coloridas', 'Cores sólidas em tela cheia para testar pixels, iluminar e usar como fundo.'],
  de: ['Farbbildschirme', 'Vollflächige Farben im Vollbild für Pixeltests, Licht und Hintergründe.'],
  fr: ['Écrans de couleur', 'Couleurs unies en plein écran pour tester les pixels, éclairer et servir de fond.'],
  it: ['Schermi colorati', 'Colori pieni a schermo intero per test dei pixel, illuminazione e sfondi.'],
  nl: ['Kleurschermen', 'Effen kleuren op volledig scherm voor pixeltests, verlichting en achtergronden.'],
  id: ['Layar warna', 'Warna solid layar penuh untuk tes piksel, penerangan, dan latar belakang.'],
  tr: ['Renkli ekranlar', 'Piksel testi, aydınlatma ve arka plan için tam ekran düz renkler.'],
}

/** Translated URL slugs for the hubs. */
export const HUB_SLUGS: Partial<Record<LanguageCode, Record<string, string>>> = {
  es: { 'color-screens': 'pantallas-de-colores', 'screen-tests': 'pruebas-de-pantalla', screensavers: 'salvapantallas', 'prank-screens': 'pantallas-de-broma', 'visual-effects': 'efectos-visuales', 'online-timers': 'temporizadores-online', 'light-and-sound': 'luz-y-sonido' },
  'pt-br': { 'color-screens': 'telas-coloridas', 'screen-tests': 'testes-de-tela', screensavers: 'protetores-de-tela', 'prank-screens': 'telas-de-pegadinha', 'visual-effects': 'efeitos-visuais', 'online-timers': 'temporizadores-online', 'light-and-sound': 'luz-e-som' },
  de: { 'color-screens': 'farbbildschirme', 'screen-tests': 'bildschirmtests', screensavers: 'bildschirmschoner', 'prank-screens': 'scherz-bildschirme', 'visual-effects': 'visuelle-effekte', 'online-timers': 'online-timer', 'light-and-sound': 'licht-und-klang' },
  fr: { 'color-screens': 'ecrans-de-couleur', 'screen-tests': 'tests-ecran', screensavers: 'economiseurs-ecran', 'prank-screens': 'ecrans-blagues', 'visual-effects': 'effets-visuels', 'online-timers': 'minuteurs-en-ligne', 'light-and-sound': 'lumiere-et-son' },
  it: { 'color-screens': 'schermi-colorati', 'screen-tests': 'test-schermo', screensavers: 'salvaschermi', 'prank-screens': 'schermi-scherzo', 'visual-effects': 'effetti-visivi', 'online-timers': 'timer-online', 'light-and-sound': 'luce-e-suono' },
  nl: { 'color-screens': 'kleurschermen', 'screen-tests': 'schermtests', screensavers: 'schermbeveiligingen', 'prank-screens': 'grapschermen', 'visual-effects': 'visuele-effecten', 'online-timers': 'online-timers', 'light-and-sound': 'licht-en-geluid' },
  id: { 'color-screens': 'layar-warna', 'screen-tests': 'tes-layar', screensavers: 'screensaver-online', 'prank-screens': 'layar-prank', 'visual-effects': 'efek-visual', 'online-timers': 'timer-online', 'light-and-sound': 'cahaya-dan-suara' },
  tr: { 'color-screens': 'renkli-ekranlar', 'screen-tests': 'ekran-testleri', screensavers: 'ekran-koruyucular', 'prank-screens': 'saka-ekranlari', 'visual-effects': 'gorsel-efektler', 'online-timers': 'online-zamanlayicilar', 'light-and-sound': 'isik-ve-ses' },
}
