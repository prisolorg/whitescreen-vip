import { ENGLISH_ONLY_PREFIXES, SUPPORTED_LOCALES, isEnglishOnlyPath } from './locale-routing'
import { buildSlugMap, translatedSlugPairs } from './localized-slugs'
import { BACKGROUND_ITEMS } from './backgrounds-data'
import { GUIDE_SLUG_ALIASES } from './guides-content'

/** Localized URL for an English path, using the build-time slug maps (this file also loads in astro.config). */
function localized(path: string, lang: (typeof SUPPORTED_LOCALES)[number]) {
  if (lang === 'en' || isEnglishOnlyPath(path.replace(/\/$/, ''))) return path
  const [, first, second, ...rest] = path.split('/')
  const map = buildSlugMap(lang)
  const local = second ? [map.get(`${first}/${second}`) ?? second] : second === '' ? [''] : []
  return ['', lang, map.get(first) ?? first, ...local, ...rest].join('/').replace(/\/\/$/, '/')
}

/**
 * URLs from the previous WordPress site (whitescreen.vip page, post and category sitemaps) that
 * have no page with the same path here. Each gets a 301 to its closest equivalent.
 */
/**
 * Image files from the previous site (still linked from other sites and image search). They only get
 * real 301s (vercel.json / _redirects), not Astro redirect pages, since those would become folders.
 */
export const ASSET_REDIRECTS: Record<string, string> = {
  '/images/white-screen.webp': '/images/colors/white-screen.png',
  '/images/white-screen-logo.png': '/icon-512.png',
}

/**
 * Language folders from the previous WordPress site that this site does not have (Search Console still
 * crawls them and reports 404s). Every URL under each folder gets a real 301 (vercel.json / _redirects only,
 * since Astro redirect pages cannot match wildcards). Portuguese goes to Brazilian Portuguese; the rest to English.
 */
export const OLD_LOCALE_REDIRECTS: Record<string, string> = {
  pt: '/pt-br/',
  ...Object.fromEntries(['ar', 'ms', 'pl', 'ru', 'uk', 'ko', 'ja', 'sv', 'zh', 'vi', 'hi', 'th'].map((lang) => [lang, '/'])),
}

export const LEGACY_REDIRECTS: Record<string, string> = {
  '/contact-us/': '/contact/',
  '/about-us/': '/about/',
  '/windows-10-fake-update-screen/': '/fake-windows-update-screen/',
  '/fake-broken-screen/': '/broken-screen/',
  '/how-to-check-dead-pixels-on-any-device/': '/guides/how-to-check-dead-pixels/',
  '/category/blog/': '/guides/',
  // Off-white shade pages: the homepage white screen (with its custom color picker) replaces them.
  ...Object.fromEntries(
    ['linen', 'oldlace', 'mint-cream', 'lavender-blush', 'ivory', 'honeydew', 'ghost-white', 'floralwhite', 'beige', 'azure', 'alice-blue', 'seashell', 'snow-white', 'white-smoke', 'white-solid'].map(
      (slug) => [`/${slug}/`, '/'],
    ),
  ),
}

/** Pages removed from this site; each language version 301s to the replacement. */
const REMOVED_PAGES: Record<string, string> = {
  '/white-screen/': '/',
  '/bright-white-screen/': '/',
  '/custom-dvd-screensaver/': '/dvd-screensaver/',
  '/snow-screen/': '/matrix-screensaver/',
  // TV static merged into the white noise generator; noise pages renamed to "generator".
  '/static-screen/': '/white-noise-generator/',
  '/white-noise-screen/': '/white-noise-generator/',
  '/brown-noise-screen/': '/brown-noise-generator/',
  '/pink-noise-screen/': '/pink-noise-generator/',
  // Retired background pages go to the closest page that replaced them.
  '/backgrounds/warm-beige/': '/backgrounds/beige-background/',
  '/backgrounds/soft-lavender/': '/backgrounds/pastel-background/',
  '/backgrounds/purple-dream/': '/backgrounds/purple-background/',
  '/backgrounds/midnight-cosmic-purple/': '/backgrounds/purple-background/',
  '/backgrounds/carbon-dark/': '/backgrounds/dark-background/',
  '/backgrounds/deep-navy/': '/backgrounds/dark-background/',
  '/backgrounds/forest-background/': '/backgrounds/green-background/',
  '/backgrounds/sunset-glow/': '/backgrounds/aesthetic-background/',
  '/backgrounds/ocean-breeze/': '/backgrounds/gradient-background/',
  '/backgrounds/blurred-studio/': '/backgrounds/virtual-office/',
  '/backgrounds/matrix-code/': '/matrix-screensaver/',
  // Screen uniformity test merged into the gray screen (it now has the 5–75% gray levels).
  '/screen-uniformity-test/': '/gray-screen/',
  // Renamed Dec 2026 to match its H1 ("fake windows update screen", 1.9K).
  '/fake-windows-10-update/': '/fake-windows-update-screen/',
  // Windows 11, XP setup and XP boot update pranks merged (Dec 2026) into the fake Windows update page (version picker).
  '/fake-windows-11-update/': '/fake-windows-update-screen/',
  '/fake-windows-xp-update/': '/fake-windows-update-screen/',
  '/fake-windows-xp-boot/': '/fake-windows-update-screen/',
}

/** Translated slugs of removed tool pages (taken from the tool's translated name), per language. */
const REMOVED_TRANSLATED: [from: Record<string, string>, to: string][] = [
  [
    { es: 'prueba-de-uniformidad', 'pt-br': 'teste-de-uniformidade', de: 'bildschirm-homogenitaetstest', fr: 'test-d-uniformite-d-ecran', it: 'test-uniformita-schermo', nl: 'scherm-uniformiteitstest', id: 'uji-keseragaman-layar', tr: 'ekran-homojenlik-testi' },
    '/gray-screen/',
  ],
  // Indonesian prank screens renamed (Dec 2026) to the English names Indonesians search for.
  [{ id: 'layar-tanpa-sinyal' }, '/no-signal-screen/'],
  [{ id: 'efek-layar-retak' }, '/broken-screen/'],
  [{ id: 'ketik-kode-hacker' }, '/hacker-typer/'],
  [{ id: 'simulator-layar-diretas' }, '/hacked-screen/'],
  [{ id: 'pembaruan-palsu-windows-10' }, '/fake-windows-update-screen/'],
  [{ id: 'pembaruan-palsu-windows-11' }, '/fake-windows-update-screen/'],
  [{ id: 'pembaruan-palsu-mac' }, '/fake-mac-update/'],
  [{ id: 'pembaruan-palsu-android' }, '/fake-android-update/'],
  [{ id: 'booting-palsu-windows-xp' }, '/fake-windows-update-screen/'],
  // The fake Windows update page dropped "10" from its translated names (Dec 2026): the old translated addresses.
  [{ es: 'actualizacion-falsa-windows-10', 'pt-br': 'atualizacao-falsa-windows-10', de: 'windows-10-update-simulation', fr: 'fausse-mise-a-jour-windows-10', it: 'aggiornamento-falso-windows-10', nl: 'nep-windows-10-update', tr: 'sahte-windows-10-guncellemesi' }, '/fake-windows-update-screen/'],
  // Merged Windows update pranks (see REMOVED_PAGES): their translated addresses.
  [{ es: 'actualizacion-falsa-windows-11', 'pt-br': 'atualizacao-falsa-windows-11', de: 'windows-11-update-simulation', fr: 'fausse-mise-a-jour-windows-11', it: 'aggiornamento-falso-windows-11', nl: 'nep-windows-11-update', tr: 'sahte-windows-11-guncellemesi' }, '/fake-windows-update-screen/'],
  [{ es: 'instalacion-falsa-windows-xp', 'pt-br': 'instalacao-falsa-windows-xp', de: 'windows-xp-setup-simulation', fr: 'fausse-installation-windows-xp', it: 'installazione-falsa-windows-xp', nl: 'nep-windows-xp-installatie', id: 'instalasi-palsu-windows-xp', tr: 'sahte-windows-xp-kurulumu' }, '/fake-windows-update-screen/'],
  [{ es: 'arranque-falso-windows-xp', 'pt-br': 'inicializacao-falsa-windows-xp', de: 'windows-xp-boot-simulation', fr: 'demarrage-faux-windows-xp', it: 'avvio-falso-windows-xp', nl: 'nep-windows-xp-opstarten', id: 'windows-xp-boot-screen', tr: 'sahte-windows-xp-baslangici' }, '/fake-windows-update-screen/'],
  [{ id: 'layar-rapat-zoom-palsu' }, '/fake-zoom-meeting/'],
  [{ id: 'layar-rapat-teams-palsu' }, '/fake-teams-meeting/'],
  [{ id: 'layar-google-meet-palsu' }, '/fake-google-meet/'],
  [{ id: 'layar-biru-kematian-palsu' }, '/fake-blue-screen-of-death/'],
  [{ id: 'layar-radar-palsu' }, '/fake-radar-screen/'],
  // German and Spanish tool pages renamed (Dec 2026) to the words people search for: their old translated addresses.
  [{ de: 'bildrate-test', es: 'prueba-de-fps' }, '/frame-rate-test/'],
  [{ de: 'bildwiederholrate-test', es: 'prueba-de-frecuencia-de-actualizacion' }, '/screen-refresh-rate-test/'],
  [{ de: 'vollbild-countdown' }, '/countdown-timer/'],
  [{ de: 'oled-grautest', es: 'prueba-gris-para-oled' }, '/oled-gray-test/'],
  [{ de: 'vollbild-stoppuhr', es: 'cronometro-pantalla-completa' }, '/stopwatch/'],
  [{ de: 'bildschirm-einbrenn-test' }, '/screen-burn-in-test/'],
  [{ de: 'windows-update-simulation' }, '/fake-windows-update-screen/'],
  [{ de: 'verlaufsbildschirm', es: 'pantalla-de-degradado' }, '/gradient-screen/'],
  [{ de: 'displayschaden-effekt' }, '/broken-screen/'],
  [{ de: 'bildschirm-aufloesungstest', es: 'prueba-de-resolucion' }, '/screen-resolution-test/'],
  [{ de: 'bildschirm-farbtest', es: 'prueba-de-color-de-pantalla' }, '/screen-color-test/'],
  [{ de: 'hacker-tippsimulation', es: 'escritura-hacker' }, '/hacker-typer/'],
  [{ de: 'visuelles-rauschen' }, '/visual-noise/'],
  [{ de: 'farbzyklus' }, '/color-cycle/'],
  [{ de: 'mac-update-simulation' }, '/fake-mac-update/'],
  [{ de: 'violetter-bildschirm', es: 'pantalla-purpura' }, '/purple-screen/'],
  [{ es: 'prueba-de-ghosting-del-monitor' }, '/monitor-ghosting-test/'],
  [{ es: 'pantalla-sin-senal' }, '/no-signal-screen/'],
  [{ es: 'prueba-de-pantalla-tactil' }, '/touch-screen-test/'],
  [{ es: 'pantalla-de-radar-falsa' }, '/fake-radar-screen/'],
  // Italian tool pages renamed (Dec 2026) to the words people search for: their old translated addresses.
  [{ it: 'test-grigi-per-oled' }, '/oled-gray-test/'],
  [{ it: 'test-burn-in-schermo' }, '/screen-burn-in-test/'],
  [{ it: 'test-frequenza-di-aggiornamento' }, '/screen-refresh-rate-test/'],
  [{ it: 'schermo-nessun-segnale' }, '/no-signal-screen/'],
  [{ it: 'rumore-visivo' }, '/visual-noise/'],
  [{ it: 'salvaschermo-dvd' }, '/dvd-screensaver/'],
  // French tool pages renamed (Dec 2026) to the words people search for: their old translated addresses.
  [{ fr: 'test-de-frequence-de-rafraichissement' }, '/screen-refresh-rate-test/'],
  [{ fr: 'test-de-ghosting-d-ecran' }, '/monitor-ghosting-test/'],
  [{ fr: 'ecran-aucun-signal' }, '/no-signal-screen/'],
  [{ fr: 'generateur-de-bruit-marron' }, '/brown-noise-generator/'],
  [{ fr: 'bruit-visuel-anime' }, '/visual-noise/'],
  [{ fr: 'chronometre-plein-ecran' }, '/stopwatch/'],
  [{ fr: 'ecran-de-veille-dvd' }, '/dvd-screensaver/'],
  [{ fr: 'simulation-de-frappe-hacker' }, '/hacker-typer/'],
  // Turkish tool pages renamed (Dec 2026) to the words people search for: their old translated addresses.
  [{ tr: 'monitor-golgelenme-testi' }, '/monitor-ghosting-test/'],
  [{ tr: 'kare-hizi-testi' }, '/frame-rate-test/'],
  [{ tr: 'goruntulu-gorusme-isigi' }, '/zoom-lighting/'],
  [{ tr: 'dvd-ekran-koruyucu' }, '/dvd-screensaver/'],
  [{ tr: 'pomodoro-zamanlayici' }, '/pomodoro-timer/'],
  [{ tr: 'kahverengi-gurultu-uretici' }, '/brown-noise-generator/'],
  [{ tr: 'pembe-gurultu-uretici' }, '/pink-noise-generator/'],
  [{ tr: 'gorsel-piksel-paraziti' }, '/visual-noise/'],
]
for (const [slugs, to] of REMOVED_TRANSLATED) {
  for (const lang of SUPPORTED_LOCALES) {
    if (slugs[lang]) LEGACY_REDIRECTS[`/${lang}/${slugs[lang]}/`] = localized(to, lang)
  }
}
for (const [from, to] of Object.entries(REMOVED_PAGES)) {
  for (const lang of SUPPORTED_LOCALES) {
    const prefix = lang === 'en' ? '' : `/${lang}`
    LEGACY_REDIRECTS[`${prefix}${from}`] = localized(to, lang)
  }
}

// Translated URLs: the earlier English-slug address in each language (e.g. /es/red-screen/)
// 301s to the translated one (/es/pantalla-roja/).
for (const lang of SUPPORTED_LOCALES) {
  const map = buildSlugMap(lang)
  for (const [english, local] of translatedSlugPairs(lang)) {
    if (english.includes('/')) {
      // A guide: /es/guides/dead-pixel-test/ → /es/guias/prueba-de-pixeles-muertos/
      const [section] = english.split('/')
      LEGACY_REDIRECTS[`/${lang}/${english}/`] = `/${lang}/${map.get(section) ?? section}/${local}/`
    } else if (isEnglishOnlyPath(`/${english}`)) {
      // Legal pages used to have a translated copy; it now 301s to the single English page.
      LEGACY_REDIRECTS[`/${lang}/${local}/`] = `/${english}/`
      LEGACY_REDIRECTS[`/${lang}/${english}/`] = `/${english}/`
    } else {
      LEGACY_REDIRECTS[`/${lang}/${english}/`] = `/${lang}/${local}/`
    }
  }
}

// Old background slugs: in English they still render (with a canonical to the real page); in other
// languages the old /es/backgrounds/pure-white/ address goes straight to the translated page.
for (const lang of SUPPORTED_LOCALES) {
  if (lang === 'en') continue
  for (const item of BACKGROUND_ITEMS) {
    for (const alias of item.aliases ?? []) LEGACY_REDIRECTS[`/${lang}/backgrounds/${alias}/`] = localized(`/backgrounds/${item.slug}/`, lang)
  }
}

// /es/terms/ → /terms/ and so on: English-only pages have one URL.
for (const lang of SUPPORTED_LOCALES) {
  if (lang === 'en') continue
  for (const prefix of ENGLISH_ONLY_PREFIXES) LEGACY_REDIRECTS[`/${lang}${prefix}/`] = `${prefix}/`
}

// German and Spanish articles and guides renamed (Dec 2026) to the words people search for: their old translated addresses.
const RENAMED_ARTICLES: [lang: (typeof SUPPORTED_LOCALES)[number], from: string, to: string][] = [
  ['de', 'bildschirmprobleme/bildnachleuchten', '/screen-problems/image-retention/'],
  ['de', 'bildschirmprobleme/bildschirmflackern', '/screen-problems/screen-flickering/'],
  ['de', 'bildschirmprobleme/haengender-pixel', '/screen-problems/stuck-pixel/'],
  ['de', 'bildschirmprobleme/heisser-pixel', '/screen-problems/hot-pixel/'],
  ['de', 'bildschirmprobleme/einbrennen', '/screen-problems/screen-burn-in/'],
  ['de', 'hintergruende/aesthetischer-hintergrund', '/backgrounds/aesthetic-background/'],
  ['de', 'hintergruende/virtueller-buero-hintergrund', '/backgrounds/virtual-office/'],
  ['de', 'hintergruende/verlaufshintergrund', '/backgrounds/gradient-background/'],
  ['de', 'ratgeber/bildschirm-homogenitaetstest', '/guides/screen-uniformity-test/'],
  ['de', 'ratgeber/monitortest', '/guides/how-to-test-a-new-monitor/'],
  // Spanish (Dec 2026).
  ['es', 'problemas-de-pantalla/fuga-de-retroiluminacion', '/screen-problems/backlight-bleed/'],
  ['es', 'problemas-de-pantalla/brillo-ips', '/screen-problems/ips-glow/'],
  ['es', 'problemas-de-pantalla/parpadeo-de-pantalla', '/screen-problems/screen-flickering/'],
  ['es', 'problemas-de-pantalla/tearing-de-pantalla', '/screen-problems/screen-tearing/'],
  ['es', 'glosario/frecuencia-de-actualizacion', '/glossary/refresh-rate/'],
  ['es', 'fondos/fondo-estetico', '/backgrounds/aesthetic-background/'],
  ['es', 'fondos/fondo-de-oficina-virtual', '/backgrounds/virtual-office/'],
  ['es', 'fondos/fondo-de-papel-cuadriculado', '/backgrounds/graph-paper/'],
  ['es', 'guias/prueba-de-uniformidad-de-pantalla', '/guides/screen-uniformity-test/'],
  ['es', 'guias/pantalla-blanca-para-calcar-y-dibujar', '/guides/fullscreen-white-screen-for-drawing-and-tracing/'],
  ['es', 'guias/prueba-de-pixeles-muertos', '/guides/how-to-check-dead-pixels/'],
  ['es', 'guias/prueba-de-monitor', '/guides/how-to-test-a-new-monitor/'],
  ['tr', 'sozluk/oled-ve-lcd', '/glossary/oled-vs-lcd/'],
]
for (const [lang, from, to] of RENAMED_ARTICLES) LEGACY_REDIRECTS[`/${lang}/${from}/`] = localized(to, lang)

// Old English guide addresses (e.g. /guides/how-to-test-monitor-dead-pixels/) 301 to the guide in every language.
for (const [alias, slug] of Object.entries(GUIDE_SLUG_ALIASES)) {
  for (const lang of SUPPORTED_LOCALES) {
    if (lang === 'en') LEGACY_REDIRECTS[`/guides/${alias}/`] = `/guides/${slug}/`
    else LEGACY_REDIRECTS[localized(`/guides/${alias}/`, lang)] = localized(`/guides/${slug}/`, lang)
  }
}

// English guides renamed (Dec 2026) so they stop competing with the tool pages of the same name
// (/dead-pixel-test/, /monitor-test/, /screen-color-test/): the old guide address in every language.
const RENAMED_GUIDE_SLUGS: Record<string, string> = {
  'dead-pixel-test': 'how-to-check-dead-pixels',
  'monitor-test': 'how-to-test-a-new-monitor',
  'screen-color-test': 'check-monitor-color-accuracy',
}
for (const [old, slug] of Object.entries(RENAMED_GUIDE_SLUGS)) {
  for (const lang of SUPPORTED_LOCALES) {
    const from = lang === 'en' ? `/guides/${old}/` : `/${lang}/${buildSlugMap(lang).get('guides') ?? 'guides'}/${old}/`
    LEGACY_REDIRECTS[from] = localized(`/guides/${slug}/`, lang)
  }
}

// Collapse chains (A → B → C becomes A → C) so every old address is one 301 from its final page.
for (const from of Object.keys(LEGACY_REDIRECTS)) {
  let to = LEGACY_REDIRECTS[from]
  for (let hops = 0; LEGACY_REDIRECTS[to] && LEGACY_REDIRECTS[to] !== from && hops < 5; hops++) to = LEGACY_REDIRECTS[to]
  LEGACY_REDIRECTS[from] = to
}
