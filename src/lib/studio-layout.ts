/**
 * Layout test: the "studio" tool layout (centered title above a full-width preview, no ads in the
 * first viewport, presets and keep-awake) runs only on these color pages. Every other page keeps the
 * classic layout. Add or remove color ids here to widen or roll back the test; all languages follow.
 *
 * Started 2026-11-14 on: / (white), /black-screen, /red-screen, /green-screen, /blue-screen, /yellow-screen;
 * extended 2026-11-15 to every color screen.
 */
export const STUDIO_LAYOUT_COLORS: ReadonlySet<string> = new Set(['white', 'black', 'red', 'green', 'blue', 'yellow', 'gray', 'orange', 'pink', 'purple', 'cyan', 'magenta'])

export const usesStudioLayout = (colorId: string) => STUDIO_LAYOUT_COLORS.has(colorId)

/** Every tool page (/dead-pixel-test etc.) and every background page uses the studio layout too. */
export const STUDIO_TOOL_PAGES = true
export const STUDIO_BACKGROUND_PAGES = true

/**
 * Prank pages moving, one at a time, to the sidebar layout of the colour screens (title with a 728×90 beside it,
 * the prank on the left, its settings card on the right, the other pranks in a row underneath).
 */
export const PRANK_SIDEBAR_SLUGS: ReadonlySet<string> = new Set(['fake-mac-update', 'fake-windows-update-screen', 'fake-android-update', 'fake-chrome-os-update', 'fake-ubuntu-update', 'broken-screen', 'fake-blue-screen-of-death', 'hacker-typer', 'hacked-screen', 'no-signal-screen', 'fake-zoom-meeting', 'fake-teams-meeting', 'fake-google-meet', 'fake-slack-huddle', 'fake-radar-screen'])

/** Screen tests moving, one at a time, to the same sidebar layout; their card ends in Start test. */
export const TEST_SIDEBAR_SLUGS: ReadonlySet<string> = new Set(['dead-pixel-test', 'monitor-test', 'frame-rate-test', 'contrast-checker', 'screen-refresh-rate-test', 'monitor-ghosting-test', 'screen-color-test', 'touch-screen-test', 'oled-burn-in-test', 'oled-gray-test', 'screen-resolution-test', 'screen-burn-in-test'])

/** Online timers moving, one at a time, to the same sidebar layout; their card ends in Go fullscreen. */
export const UTILITY_SIDEBAR_SLUGS: ReadonlySet<string> = new Set(['countdown-timer', 'new-year-countdown', 'stopwatch', 'pomodoro-timer'])

/** Screensavers on the same sidebar layout; their card ends in Go fullscreen. */
export const SCREENSAVER_SIDEBAR_SLUGS: ReadonlySet<string> = new Set(['matrix-screensaver', 'flip-clock-screensaver', 'dvd-screensaver', 'motivational-quote-screensaver'])

/** Light & sound tools on the same sidebar layout. */
export const LIGHT_SOUND_SIDEBAR_SLUGS: ReadonlySet<string> = new Set<string>([])
