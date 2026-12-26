/**
 * English <title> and meta description for every tool page.
 * Titles follow "Keyword – action or benefit + modifier" and stay within 60 characters;
 * descriptions lead with the keyword, say what you can do, and end with a reason to click.
 */
/** The year the New Year countdown is heading for, as of the build (it rolls over with the next build after New Year). */
const NEXT_YEAR = new Date().getFullYear() + 1

export const TOOL_META: Record<string, [title: string, description: string]> = {
  'white-screen': [
    'White Screen – Go Full Screen at 100% Brightness (Free)',
    'Open a bright white screen in full screen with 1 click. Use it for Zoom lighting, video calls, photography, monitor cleaning and dead pixel tests. Free.',
  ],
  'black-screen': [
    'Black Screen – Go Fullscreen Black Instantly (Free, 4K)',
    'Turn your whole display pure black (#000000) in one click. Hide the screen, check backlight bleed or save OLED power. Free, works on any device.',
  ],
  'red-screen': [
    'Red Screen – Full Red Display in 1 Click (Free)',
    'Fill your screen with pure red (#FF0000) in one click. Find stuck pixels, set a red mood light or test the red subpixels. Free, no sign-up.',
  ],
  'green-screen': [
    'Green Screen – Fullscreen Chroma Key Green (Free)',
    'Green screen in fullscreen: pure #00FF00 or chroma key green for video backdrops, keying, pixel checks and photo light. Free, no download.',
  ],
  'blue-screen': [
    'Blue Screen – Open a Full Blue Display Instantly (Free)',
    'Make your whole screen pure blue (#0000FF) in one click. Test blue subpixels, use it as a chroma backdrop or a calm light. Free, no sign-up.',
  ],
  'yellow-screen': [
    'Yellow Screen – Full Yellow Display in 1 Click (Free)',
    'Yellow screen in one click: fill your display with solid yellow (yellow hex code #FFFF00) for warm light, photos or a pixel check. Free.',
  ],
  'orange-screen': [
    'Orange Screen: Full Screen Orange Light & Night Light',
    'Fill your screen with orange for a soft night light, party or Halloween glow and warm lighting for calls. Adjust brightness, download a PNG. Free',
  ],
  'pink-screen': [
    'Pink Screen – Fullscreen Pink Light in 1 Click (Free)',
    'Turn your screen hot pink (#FF69B4) for flattering selfie light, room ambience or display tests. Free fullscreen color, works on phone and PC.',
  ],
  'purple-screen': [
    'Purple Screen – Fullscreen Purple Light in 1 Tap (Free)',
    'Fill your screen with vivid purple for mood lighting, streams or testing red and blue subpixels. One click to fullscreen, free and no sign-up.',
  ],
  'cyan-screen': [
    'Cyan Screen – Fullscreen Cyan Color Test (Free)',
    'Open a pure cyan screen (#00FFFF) to test green and blue subpixels, spot stuck red pixels or add a cool light. Free fullscreen, no download.',
  ],
  'magenta-screen': [
    'Magenta Screen: Full Screen #FF00FF, Light & Test',
    'Fill your screen with magenta for neon party light and stream backdrops, print a magenta test page from a PNG or spot stuck green pixels. Free',
  ],
  'gray-screen': [
    'Grey Screen – Dark, Light & 50% Gray Uniformity Test',
    'Open a fullscreen grey screen in 5 gray levels, from dark grey to light gray. Check uniformity, clouding and backlight bleed, or download a PNG. Free.',
  ],
  'dead-pixel-test': [
    'Dead Pixel Test – Stuck Pixel Checker for Any Screen (Free)',
    'Dead pixel test for any monitor, laptop, TV or phone: 9 fullscreen colors reveal dead, stuck and hot pixels in a minute, before your return window closes. Free.',
  ],
  'screen-uniformity-test': [
    'Screen Uniformity Test – Spot Backlight Bleed (Free)',
    'Check your display for backlight bleed, clouding, IPS glow and vignetting with fullscreen gray and black fields. Free test, takes two minutes.',
  ],
  'monitor-test': [
    'Screen Test – Monitor & Display Test Online (Free)',
    'Free online screen test: 7 fullscreen patterns check your monitor or laptop display for color, gamma, sharpness and banding. No download.',
  ],
  'oled-gray-test': [
    'OLED Grey Uniformity Test – Banding & Mura Check (Free)',
    'Free OLED grey uniformity test: dark gray steps from 1% to 20% and a near-black ramp reveal banding, mura and black crush on any OLED phone, TV or monitor.',
  ],
  'oled-burn-in-test': [
    'OLED Burn-In Test – Retention Check for Phone & TV (Free)',
    'OLED burn-in test with fullscreen gray, red, green, blue and white fields. Spot faded logos, status bars and image retention on phones, TVs and monitors. Free.',
  ],
  'screen-burn-in-test': [
    'Screen Burn-In Test – Check & Fix Image Retention (Free)',
    'Find burn-in and ghost images on any screen, then run a fixer that cycles colors and noise to clear temporary retention. Free, no download.',
  ],
  'touch-screen-test': [
    'Touch Screen Test – Find Dead Zones & Test Multi-Touch',
    'Check your phone or tablet touchscreen for dead spots, ghost touches and multi-touch support. Draw, tap a grid and count fingers. Free test.',
  ],
  'screen-refresh-rate-test': [
    'Refresh Rate Test – Check Your Monitor Hz in Seconds',
    'Measure the real refresh rate of your screen (60, 120, 144, 240 Hz) right in your browser. Confirm your high-Hz monitor is set up. Free.',
  ],
  'monitor-ghosting-test': [
    'Monitor Ghosting Test – See Motion Blur & Overdrive (Free)',
    'See ghosting, smearing and overdrive artifacts on your monitor with moving targets at adjustable speeds. Tune overdrive settings. Free test.',
  ],
  'frame-rate-test': [
    'FPS Test – 30 vs 60 FPS, Frame Skipping & More (Free)',
    'FPS test online: compare 30 vs 60 FPS or any two frame rates, read scrolling text, and run a frame skipping test. Free, no download.',
  ],
  'screen-color-test': [
    'Screen Color Test – Check RGB, Ramps & Saturation (Free)',
    'Test your screen’s colors with color bars, RGB ramps and saturation patterns. Spot banding, clipping and tint in seconds. Free, any display.',
  ],
  'screen-resolution-test': [
    'What Is My Screen Resolution? – Instant Check (Free)',
    'See your screen resolution, browser viewport, pixel ratio and color depth instantly. Find out if you are really running 1080p, 1440p or 4K.',
  ],
  'no-signal-screen': [
    'No Signal Screen – TV Color Bars & HDMI Prank (Free)',
    'No signal screen with TV color bars, a bouncing HDMI message or a blue input screen in fullscreen, plus an optional 1 kHz tone. Free.',
  ],
  'white-noise-generator': [
    'White Noise Generator – Free Online White Noise for Focus',
    'Play free white noise online to focus, mask distractions or fall asleep. Adjust volume and tone, set a sleep timer and watch TV static.',
  ],
  'brown-noise-generator': [
    'Brown Noise Generator – Deep Brown Noise for Sleep (Free)',
    'Play deep, rumbling brown noise online for sleep, ADHD focus and tinnitus relief. Adjust tone and volume, set a sleep timer. Free, no app.',
  ],
  'pink-noise-generator': [
    'Pink Noise Generator – Soft Pink Noise for Sleep (Free)',
    'Play balanced pink noise online for deeper sleep, study and relaxation. Shape the tone, set the volume and a sleep timer. Free, no download.',
  ],
  'broken-screen': [
    'Broken Screen Prank – Realistic Cracked Glass (Free)',
    'Fool friends with a realistic cracked screen in fullscreen: shattered glass, a missing piece and a crack sound. Tap to add cracks. Free prank.',
  ],
  'hacker-typer': [
    'Hacker Typer – Type Like a Movie Hacker (Free Prank)',
    'Hacker Typer turns any key you mash into real-looking code, so you look like a movie hacker. Trigger "Access Granted" in fullscreen. Free.',
  ],
  'hacked-screen': [
    'Hacked Screen Prank – Fake "You Have Been Hacked" Screen',
    'Show a fake hacked screen with glitch text, scrolling logs and a countdown. Harmless, with an optional “just kidding” note. Free fullscreen prank.',
  ],
  'zoom-lighting': [
    'Zoom Lighting – Use Your Screen as a Video Call Light',
    'Light your face on Zoom, Meet or Teams with your own screen. Pick warm or cool color temperature and brightness. Free, no ring light needed.',
  ],
  'ring-light': [
    'Ring Light Online – Free Screen Ring Light for Selfies',
    'Ring light online for selfies, video calls and makeup: adjust size, warmth and brightness, then go fullscreen. Free, no app.',
  ],
  'visual-noise': [
    'Visual Noise – Animated Fog, Plasma & Grain (Free)',
    'Fill your screen with animated visual noise: flowing fog, colorful plasma and fine grain. Use it for backgrounds, textures or relaxation. Free.',
  ],
  'color-cycle': [
    'Color Changing Screen – Smooth Rainbow Light (Free)',
    'Make your screen smoothly cycle through rainbow colors for mood lighting, parties or display tests. Set speed and brightness. Free fullscreen.',
  ],
  'gradient-screen': [
    'Gradient Screen – Fullscreen Color Gradient Maker (Free)',
    'Create a fullscreen gradient in any colors and angle. Use it as ambient light, a wallpaper or a banding test, and download it as an image. Free.',
  ],
  'matrix-screensaver': [
    'Matrix Screensaver – Digital Rain & Code Background (Free)',
    'Matrix screensaver online: falling code in fullscreen in green, blue, red or gold, with katakana, binary or letters. For desks, TVs and streams. Free, no install.',
  ],
  'flip-clock-screensaver': [
    'Flip Clock Screensaver – Fullscreen Clock with Seconds (Free)',
    'Flip clock screensaver with animated split-flap digits, 12/24-hour time, seconds and date. Turn any desk, tablet or TV into a fullscreen clock. Free, no app.',
  ],
  'dvd-screensaver': [
    'DVD Screensaver – Bouncing Logo, Watch It Hit the Corner',
    'Watch the classic bouncing DVD logo change color on every wall and celebrate the corner hit. Adjust speed and size, go fullscreen. Free.',
  ],
  'motivational-quote-screensaver': [
    'Motivational Quotes Screensaver – Wallpaper & TV Display (Free)',
    'Motivational quotes screensaver: 30 classic inspirational quotes, 5 calm backgrounds and an optional clock for a desk, office TV or classroom. Free.',
  ],
  'countdown-timer': [
    'Countdown Timer – Big Fullscreen Online Timer (Free)',
    'Start a big fullscreen countdown timer for classes, meetings, workouts or exams. Set minutes and seconds, get an alarm at zero. Free, no app.',
  ],
  'new-year-countdown': [
    `New Year Countdown ${NEXT_YEAR} – Live Fullscreen Clock (Free)`,
    `Live New Year countdown to midnight in your time zone or any city: days, hours, minutes and seconds, a giant final 10 seconds and fireworks. Free.`,
  ],
  'contrast-checker': [
    'Color Contrast Checker – WCAG AA & AAA Contrast Ratio (Free)',
    'Free color contrast checker: pick text and background colors to see the WCAG contrast ratio, AA and AAA pass or fail, and a passing color.',
  ],
  'pomodoro-timer': [
    'Pomodoro Timer – 25 Minute Focus & Study Timer Online (Free)',
    'Pomodoro timer online: 25-minute focus, short and long breaks, auto-start and a chime, with a big fullscreen countdown for study or work. Free, no sign-up.',
  ],
  stopwatch: [
    'Online Stopwatch – Fullscreen Stopwatch With Laps (Free)',
    'Start a big fullscreen online stopwatch with lap times to the hundredth of a second. Use it for workouts, races and classes. Free, no app.',
  ],
  'fake-windows-update-screen': [
    'Fake Windows Update Screen – Windows 11, 10, 7 & XP (Free)',
    'Fake Windows update screen for Windows 11, 10, 7 or XP: set the update time and starting percentage, go fullscreen, add a BSOD twist. Free.',
  ],
  'fake-windows-11-update': [
    'Fake Windows 11 Update Screen – Realistic Prank (Free)',
    'Open a convincing fake Windows 11 "Working on updates" screen in fullscreen. A harmless prank or break cover. Free, press Esc to exit.',
  ],
  'fake-blue-screen-of-death': [
    'Fake Blue Screen of Death – Windows BSOD Prank (Free)',
    'Fake blue screen of death for Windows 10, 11 or XP, with a sad face, stop code and progress counter. Harmless fullscreen prank. Free.',
  ],
  'fake-mac-update': [
    'Fake Mac Update Screen – Stalling macOS Prank (Free)',
    'Fake Mac update screen in fullscreen: black or white macOS install look, a progress bar that stalls and jumps, 5–120 minutes. Harmless prank. Free.',
  ],
  'fake-android-update': [
    'Fake Android Update Screen – System Update Phone Prank (Free)',
    'Fake Android update screen in fullscreen: green spinning ring, "Installing system update" and a looping progress bar on any phone or tablet. No app. Free.',
  ],
  'fake-windows-xp-update': [
    'Fake Windows XP Update Screen – Retro Prank (Free)',
    'Bring back the classic Windows XP "Installing update 2 of 18" screen in fullscreen. Nostalgic prank or retro prop for videos. Free and harmless.',
  ],
  'fake-windows-xp-boot': [
    'Fake Windows XP Boot Screen – Retro Startup (Free)',
    'Play the nostalgic Windows XP startup screen with the moving loading bar in fullscreen. Great for retro props, videos and pranks. Free.',
  ],
  'fake-chrome-os-update': [
    'Fake Chromebook Update Screen – Chrome OS Prank (Free)',
    'Show a fake Chromebook update screen that never finishes: a spinning ring and slow progress in fullscreen. Harmless prank, free, Esc to exit.',
  ],
  'fake-ubuntu-update': [
    'Fake Ubuntu Update Screen – Linux Prank (Free)',
    'Show a fake Ubuntu Linux update screen in fullscreen, with a climbing percentage you can speed up or pause. A harmless prank for friends and coworkers.',
  ],
  'fake-zoom-meeting': [
    'Fake Zoom Meeting Screen – Look Busy on a Call (Free)',
    'Show a realistic Zoom-style meeting screen with participants and your own camera preview in fullscreen. For pranks, props and videos. Free.',
  ],
  'fake-teams-meeting': [
    'Fake Teams Meeting Screen – Realistic Call Prank (Free)',
    'Open a Microsoft Teams-style meeting screen with participant tiles and your camera preview. For pranks, film props and demos. Free.',
  ],
  'fake-google-meet': [
    'Fake Google Meet Screen – Realistic Call Prank (Free)',
    'Show a Google Meet-style call with participant tiles and your camera preview in fullscreen. For pranks, videos and demos. Free, no sign-in.',
  ],
  'fake-slack-huddle': [
    'Fake Slack Huddle Screen – Video Call Prank (Free)',
    'Display a Slack-style huddle call screen with participants in fullscreen. Use it for pranks, film sets and screenshots. Free and harmless.',
  ],
  'fake-radar-screen': [
    'Fake Radar Screen – Sci-Fi Radar Sweep Simulator (Free)',
    'Run an animated radar screen with a rotating sweep, contacts and pings in fullscreen. For film props, escape rooms and pranks. Free.',
  ],
}
