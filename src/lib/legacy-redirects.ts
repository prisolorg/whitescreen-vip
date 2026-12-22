import { ENGLISH_ONLY_PREFIXES, SUPPORTED_LOCALES, isEnglishOnlyPath } from './locale-routing'
import { buildSlugMap, translatedSlugPairs } from './localized-slugs'
import { BACKGROUND_ITEMS } from './backgrounds-data'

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
  '/how-to-check-dead-pixels-on-any-device/': '/guides/dead-pixel-test/',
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
