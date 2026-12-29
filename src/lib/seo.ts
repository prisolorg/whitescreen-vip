/**
 * Per-page SEO metadata. Used by the app at runtime (App.tsx keeps <head> in sync on client
 * navigation) and by scripts/prerender.mjs, which writes it into each page's static HTML.
 * Keep this module free of React and browser globals.
 */
import { translationsFor } from './base-translations'
import { SUPPORTED_LOCALES, getLocalizedPath, isEnglishOnlyPath, type LanguageCode } from './locale-routing'
import { siteConfig } from './site'
import { getColorBySlug, SCREEN_COLORS } from './screen-colors'
import { getColorPageContent } from './color-pages'
import { TOOLS } from './tools'
import { TOOL_TRANSLATIONS } from './tool-translations'
import { getLocalizedCategory, getLocalizedTool } from './localized-tools'
import { TOOL_META } from './tool-content/meta'
import { toolH1 } from './tool-content/h1'
import { DISCLAIMER, PRIVACY_POLICY, TERMS_OF_USE } from './legal-pages'
import { hasToolTranslation } from './tool-content/i18n'
import { COLOR_HUB_NAMES, HUBS, getHub } from './hubs'
import { getCategory } from './tool-categories'
import { AUTHOR, SOCIAL_PROFILES } from './author'
import { GUIDES, getGuideBySlug } from './guides-content'
import { BACKGROUND_ITEMS, getBackgroundBySlug } from './backgrounds-data'
import { SCREEN_PROBLEMS } from './screen-problems-data'
import { GLOSSARY_ITEMS } from './glossary-data'
import { getBackground, getProblem, getTerm } from './article-i18n'
import { backgroundText } from './article-i18n/background-text'
import { articlePageText } from './article-i18n/page-text'
import {
  ABOUT_TRANSLATIONS,
  CONTACT_TRANSLATIONS,
  FEEDBACK_TRANSLATIONS,
  NOT_FOUND_TRANSLATIONS,
} from './content-pages-translations'

export const SITE_URL = siteConfig.url.replace(/\/+$/, '')
export const OG_IMAGE = `${SITE_URL}/og-image.png`

/** File name (without .png) of a page's preview card: "/guides/dead-pixel-test" → "guides--dead-pixel-test". */
export const ogImageKey = (englishPath: string) => (englishPath === '/' ? 'home' : englishPath.replace(/^\/|\/$/g, '').replaceAll('/', '--'))
const SUFFIX = ' | WhiteScreen.vip'
/** Adds the brand suffix only while the title stays within the ~60 characters search results show. */
const withSuffix = (title: string) => {
  const base = title.endsWith(SUFFIX) ? title.slice(0, -SUFFIX.length) : title
  return base.length + SUFFIX.length <= 60 ? base + SUFFIX : base
}


/**
 * /white-screen and the homepage serve the same intent ("white screen"), so the homepage is the
 * one page that ranks for it and /white-screen points its canonical there.
 */
const CANONICAL_ALIASES: Record<string, string> = {}

export type Alternate = { hreflang: string; href: string }

export type PageSeo = {
  title: string
  description: string
  canonical: string
  alternates: Alternate[]
  robots: string
  ogType: 'website' | 'article'
  ogImage: string
  lang: LanguageCode
  notFound: boolean
  /** Extra JSON-LD for <head>. Page components render their own page-specific schema. */
  jsonLd: Record<string, unknown>[]
}

export { isEnglishOnlyPath }

/**
 * The languages a page really exists in. English-only sections have just English; tool pages
 * exist in a language once their reading content is translated (colors and the rest: all).
 */
export function pageLocales(cleanPath: string): LanguageCode[] {
  if (isEnglishOnlyPath(cleanPath)) return NO_DEMAND_PATHS.en?.has(cleanPath) ? [] : ['en']
  const slug = cleanPath.slice(1)
  const locales = TOOLS.some((tool) => tool.slug === slug && !tool.swatch)
    ? SUPPORTED_LOCALES.filter((lang) => hasToolTranslation(slug, lang))
    : [...SUPPORTED_LOCALES]
  return locales.filter((lang) => !NO_DEMAND_PATHS[lang]?.has(cleanPath))
}

/**
 * Pages with no search demand in a language (Keywords Everywhere, Dec 2026): that language's copy is
 * noindexed and left out of the sitemap and hreflang, like an untranslated page.
 */
const NO_DEMAND_PATHS: Partial<Record<LanguageCode, Set<string>>> = {
  // English, worldwide (Dec 2026): fake slack huddle 0, fake ubuntu update 20, fake chromebook / chrome os update 90 / 0;
  // white screen for video calls 0 (light for video calls belongs to /zoom-lighting), monitor settings for eye strain 70,
  // and the multi-monitor guide (dual monitor setup searches are about connecting monitors, not this page).
  en: new Set([
    '/fake-slack-huddle', '/fake-ubuntu-update', '/fake-chrome-os-update',
    '/guides/white-screen-for-video-calls-and-zoom', '/guides/best-monitor-settings-for-eye-strain', '/guides/multi-monitor-setup',
  ]),
  // sarı/sari ekran, camgöbeği/turkuaz/cyan ekran, macenta/eflatun/magenta ekran: 0 searches in Turkey.
  // Prank screens: sahte windows 10 / 11 / mac / android / chrome os / ubuntu güncelleme, sahte mavi ekran, windows xp açılış,
  // sahte zoom / teams / google meet / slack huddle: 0 searches; windows xp güncelleme, sahte radar: ~10/month, too little to index.
  // Kept: kirik ekran ~18,100, sinyal yok ~1,900, hacker ekranı ~880 (hacker-typer, hacked-screen).
  tr: new Set([
    '/cyan-screen',
    '/magenta-screen',
    '/fake-windows-11-update',
    '/fake-mac-update',
    '/fake-android-update',
    '/fake-windows-xp-update',
    '/fake-windows-xp-boot',
    '/fake-chrome-os-update',
    '/fake-ubuntu-update',
    '/fake-zoom-meeting',
    '/fake-teams-meeting',
    '/fake-google-meet',
    '/fake-slack-huddle',
    '/fake-radar-screen',
    // Turkish pages with no search demand (Keywords Everywhere TR, Dec 2026) and no clicks in Search Console (3 months).
    '/hacked-screen', '/color-cycle', '/gradient-screen', '/motivational-quote-screensaver',
    '/guides/how-to-check-dead-pixels', '/guides/check-monitor-color-accuracy', '/guides/screen-uniformity-test',
    '/guides/oled-burn-in-prevention', '/guides/common-monitor-display-problems-diagnostics',
    '/backgrounds/red-background', '/backgrounds/gradient-background', '/backgrounds/neon-background', '/backgrounds/green-screen-background',
    '/backgrounds/graph-paper', '/backgrounds/gold-background', '/backgrounds/aesthetic-background', '/backgrounds/pastel-background',
    '/screen-problems/hot-pixel', '/screen-problems/image-retention', '/screen-problems/color-banding', '/screen-problems/yellow-tint-on-screen',
  ]),
  // pantalla cian / cyan / color cian: 0 searches worldwide; pantalla magenta: ~70/month, too little to index.
  // Prank screens: actualización falsa mac/android/chrome os/ubuntu, instalación/arranque falso windows xp,
  // actualización falsa windows 11, reunión falsa de teams / teams falso, slack huddle falso: 0 searches;
  // google meet falso: ~10/month, too little to index.
  es: new Set([
    // Guides with no Spanish search demand (Dec 2026): pantalla blanca para videollamadas 0, ajustes de monitor fatiga visual 0,
    // problemas comunes del monitor 0, prueba de color de pantalla 0 (overlaps the "Test de Colores" tool).
    '/guides/white-screen-for-video-calls-and-zoom', '/guides/best-monitor-settings-for-eye-strain',
    '/guides/common-monitor-display-problems-diagnostics', '/guides/check-monitor-color-accuracy',
    '/cyan-screen',
    '/magenta-screen',
    '/fake-windows-11-update',
    '/fake-mac-update',
    '/fake-android-update',
    '/fake-windows-xp-update',
    '/fake-windows-xp-boot',
    '/fake-chrome-os-update',
    '/fake-ubuntu-update',
    '/fake-zoom-meeting', // zoom falso: ~50/month, too little to index
    '/fake-teams-meeting',
    '/fake-google-meet',
    '/fake-slack-huddle',
    '/motivational-quote-screensaver', // salvapantallas frases motivadoras: 0 (Dec 2026)
    '/color-cycle', // ciclo de colores: 0, cambio de colores ~140 (Dec 2026)
    '/zoom-lighting', // luz para videollamadas / videoconferencia: ~70 each (Dec 2026)
  ]),
  // schermo/schermata ciano, schermo magenta: 0 searches in Italy.
  // Prank screens: finto/falso aggiornamento mac, android, chrome os, ubuntu; finta riunione zoom, teams; finto google meet;
  // finto slack huddle: 0 searches in Italy (Italians search these in English, which the English pages serve).
  it: new Set([
    '/cyan-screen',
    '/magenta-screen',
    '/fake-mac-update',
    '/fake-android-update',
    '/fake-chrome-os-update',
    '/fake-ubuntu-update',
    '/fake-zoom-meeting',
    '/fake-google-meet',
    '/fake-slack-huddle',
    // Italian pages with no search demand (Keywords Everywhere IT, Dec 2026) and no clicks in Search Console (3 months).
    '/color-cycle', '/gradient-screen', '/zoom-lighting',
    '/guides/screen-uniformity-test', '/guides/oled-burn-in-prevention', '/guides/how-to-test-a-new-monitor', '/guides/white-screen-for-video-calls-and-zoom',
    '/backgrounds/virtual-office', '/screen-problems/hot-pixel', '/screen-problems/image-retention',
  ]),
  // paars/paarse scherm, cyaan scherm/achtergrond, magenta scherm/achtergrond: 0 searches in the Netherlands and Belgium;
  // geel scherm: ~70/month, too little to index.
  // Prank screens: nep zoom vergadering/meeting, nep (windows / windows 11 / mac) update, windows update grap,
  // nep blauw scherm, blauw scherm grap, gehackt scherm, nep hack scherm, hacker scherm: 0 searches in Dutch
  // (Dutch users search these pranks in English, which the English pages serve).
  nl: new Set([
    '/yellow-screen',
    '/purple-screen',
    '/cyan-screen',
    '/magenta-screen',
    '/fake-zoom-meeting',
    '/fake-windows-update-screen',
    '/fake-windows-11-update',
    '/fake-blue-screen-of-death',
    '/fake-mac-update',
    '/hacked-screen',
  ]),
  // grüner bildschirm / bildschirm grün, oranger/orangener bildschirm (bildschirm orange ~20/month),
  // cyan bildschirm / bildschirm cyan, magenta bildschirm / bildschirm magenta: 0 searches in Germany.
  // gelber bildschirm is indexed: ~140/month in Germany (Dec 2026).
  // zitate bildschirmschoner ~10/month; beleuchtung videokonferenz ~50, videokonferenz licht ~40, zoom beleuchtung 0 (Dec 2026): too little to index.
  // Prank screens: fake chrome os / chromebook update, fake slack huddle, windows xp update fake: 0 searches in Germany;
  // fake ubuntu update: ~20/month, too little to index. fake android update (~170, android update fake 0) and
  // windows xp boot (~480, mostly the real boot screen; windows xp startbildschirm ~40): owner chose noindex.
  de: new Set([
    '/green-screen', '/orange-screen', '/cyan-screen', '/magenta-screen',
    '/fake-chrome-os-update', '/fake-slack-huddle', '/fake-windows-xp-update', '/fake-ubuntu-update',
    '/fake-android-update', '/fake-windows-xp-boot',
    '/motivational-quote-screensaver', '/zoom-lighting',
    // Guides with no German search demand (Dec 2026): weißer bildschirm videoanruf 0, monitor einstellungen augen 0, monitor probleme 10.
    '/guides/white-screen-for-video-calls-and-zoom', '/guides/best-monitor-settings-for-eye-strain', '/guides/common-monitor-display-problems-diagnostics',
  ]),
  // écran cyan, écran turquoise, écran magenta, écran fuchsia: 0 searches in France
  // (fond cyan ~170, fond magenta ~90 are background-image searches, not full-screen colour).
  // Prank screens, any French-language searches = indexed. 0 searches in France: fausse mise à jour mac, faux écran mise à jour (mac),
  // faux écran / appel / réunion zoom, faux google meet, fausse mise à jour chrome os / chromebook / ubuntu / windows xp, faux huddle slack.
  // Indexed: simulation hacker 90,500, écran bleu de la mort 6,600 (spiky, usually ~200), faux écran cassé 590, pas de signal 480,
  // fausse mise à jour windows 11 210 / windows 10 40, démarrage windows xp 140, écran radar 140, fausse réunion teams 10, fausse mise à jour android 10.
  fr: new Set([
    '/cyan-screen',
    '/magenta-screen',
    '/fake-mac-update',
    '/fake-zoom-meeting',
    '/fake-chrome-os-update',
    '/fake-ubuntu-update',
    '/fake-slack-huddle',
    // French pages with no search demand (Keywords Everywhere FR, Dec 2026) and almost no clicks in Search Console (3 months).
    '/color-cycle', '/gradient-screen', '/fake-android-update',
    '/guides/screen-uniformity-test', '/guides/oled-burn-in-prevention', '/guides/how-to-test-a-new-monitor', '/guides/common-monitor-display-problems-diagnostics',
  ]),
  // tela ciano, tela magenta: 0 searches in Brazil (every other "tela <cor>" has 3,600+/month).
  // Prank screens: noindexed by the owner's decision, except hacker typer (450,000/month) and broken screen (tela quebrada 18,100). Most Portuguese terms have 0 searches in Brazil, and
  // Brazilians search these pranks by their English names. Terms that do have volume, if this is revisited:
  // tela de hacker 3,600, tela azul da morte 880, radar falso 390, tela sem sinal 140.
  'pt-br': new Set([
    '/cyan-screen', '/magenta-screen',
    '/no-signal-screen', '/hacked-screen',
    '/fake-windows-update-screen', '/fake-windows-11-update', '/fake-windows-xp-update', '/fake-windows-xp-boot',
    '/fake-blue-screen-of-death', '/fake-mac-update', '/fake-android-update', '/fake-chrome-os-update', '/fake-ubuntu-update',
    '/fake-zoom-meeting', '/fake-teams-meeting', '/fake-google-meet', '/fake-slack-huddle', '/fake-radar-screen',
  ]),
  // layar oranye/orange, layar merah muda/pink, layar ungu, layar sian/cyan, layar magenta: 0 searches in Indonesia
  // (background orange/pink/ungu have volume, but those are background-image searches, not full-screen colour).
  // Prank screens: Indonesians search the English names (hacker typer, broken screen, fake windows update…), so only pages
  // with no demand in either language are dropped: fake windows xp update ~20, fake chrome os/chromebook update 0–90,
  // fake ubuntu update ~20, fake slack huddle 0.
  id: new Set([
    '/orange-screen',
    '/pink-screen',
    '/purple-screen',
    '/cyan-screen',
    '/magenta-screen',
    '/fake-windows-xp-update',
    '/fake-chrome-os-update',
    '/fake-ubuntu-update',
    '/fake-slack-huddle',
  ]),
}

function translator(language: LanguageCode) {
  return (key: string, fallback: string) => translationsFor(language)[key] || translationsFor('en')[key] || fallback
}

const BACKGROUND_CATEGORY_META: Record<string, [string, string]> = {
  solid: [
    'Solid Color Backgrounds – Free 1080p to 4K PNGs',
    'Download pure solid color backgrounds in lossless PNG: white, true black, royal blue, orange, red and deep navy, from 1080p up to 4K.',
  ],
  gradient: [
    'Gradient Backgrounds – Free 4K Desktop & Phone Gradients',
    'High-resolution linear and radial gradient backgrounds for desktops and phones. Free 1080p and 4K PNG downloads that double as banding tests.',
  ],
  'video-call': [
    'Video Call Backgrounds for Zoom, Meet & Teams',
    'Virtual office, soft studio and green screen backdrops for Zoom, Google Meet and Microsoft Teams. Free to download in HD.',
  ],
  'dark-oled': [
    'Dark & OLED Backgrounds – True Black Wallpapers',
    'True 0% black and near-black backgrounds that save battery on OLED screens and help you check backlight bleed. Free 4K downloads.',
  ],
  neon: [
    'Neon & Glow Backgrounds – Cyberpunk 4K Wallpapers',
    'Electric cyan and hot magenta neon backgrounds for gaming setups, motion tests and HDR displays. Free 1080p and 4K downloads.',
  ],
  minimal: [
    'Minimal & Aesthetic Backgrounds – Calm Wallpapers',
    'Earthy, pastel and low-contrast minimalist backgrounds for a calm, distraction-free desktop. Free high-resolution downloads.',
  ],
}

type Meta = {
  title: string
  description: string
  ogType?: 'website' | 'article'
  notFound?: boolean
  /** schema.org type for the page itself, for pages without their own schema. */
  pageType?: 'AboutPage' | 'ContactPage' | 'WebPage' | 'ProfilePage'
}

/** The "All tools" page title in each language (it used to end in English everywhere). */
const ALL_TOOLS_TITLES: Record<LanguageCode, string> = {
  en: 'All Tools – 50+ Free Screen Tests & Effects',
  es: 'Todas las herramientas de pantalla – más de 50 pruebas y efectos gratis',
  'pt-br': 'Todas as ferramentas de tela – mais de 50 testes e efeitos grátis',
  de: 'Alle Bildschirm-Tools – über 50 kostenlose Tests und Effekte',
  fr: "Tous les outils d'écran – plus de 50 tests et effets gratuits",
  it: 'Tutti gli strumenti per lo schermo – oltre 50 test ed effetti gratis',
  nl: 'Alle schermtools – meer dan 50 gratis tests en effecten',
  id: 'Semua Alat Layar – 50+ tes dan efek layar gratis',
  tr: 'Tüm Ekran Araçları – 50+ ücretsiz ekran testi ve efekti',
}

/** Hub page titles written for a search (Dec 2026); other hubs use "{name} – Free Online, No Sign-Up". */
const HUB_META_TITLES: Partial<Record<LanguageCode, Record<string, string>>> = {
  // temporizador online ~135,000/month worldwide; pantalla falsa ~720 (pantallas de broma / simuladas: 0).
  es: {
    '/online-timers': 'Temporizador online gratis: cronómetro, cuenta atrás y pomodoro',
    '/prank-screens': 'Pantallas falsas para bromas – gratis online, sin registro',
  },
}

function resolveMeta(cleanPath: string, search: string, language: LanguageCode): Meta {
  const t = translator(language)
  const notFound = (): Meta => {
    const c = NOT_FOUND_TRANSLATIONS[language] || NOT_FOUND_TRANSLATIONS.en
    return { title: c.title + SUFFIX, description: c.description, notFound: true }
  }
  const page = (dict: Record<string, { title: string; description: string }>, pageType: Meta['pageType'] = 'WebPage'): Meta => {
    const c = dict[language] || dict.en
    return { title: c.title + SUFFIX, description: c.description, pageType }
  }

  switch (cleanPath) {
    case '/':
      return {
        title: t('homeMetaTitle', 'White Screen Online – Free Fullscreen White Screen Tool'),
        description: t(
          'homeMetaDesc',
          'Open a free fullscreen white screen online. Switch colors, test your display, adjust brightness, and download white screen PNG images.',
        ),
      }
    case '/tools':
      return {
        title: ALL_TOOLS_TITLES[language] + SUFFIX,
        description: t(
          'allToolsDesc',
          'Browse all free screen tools, monitor diagnostic checkups, solid color screens, and visual effects.',
        ),
      }
    case '/about':
      return page(ABOUT_TRANSLATIONS, 'AboutPage')
    case '/contact':
      return page(CONTACT_TRANSLATIONS, 'ContactPage')
    case '/feedback':
      return page(FEEDBACK_TRANSLATIONS)
    case '/privacy-policy':
      return { title: PRIVACY_POLICY.title + SUFFIX, description: PRIVACY_POLICY.description }
    case '/terms':
      return { title: TERMS_OF_USE.title + SUFFIX, description: TERMS_OF_USE.description }
    case '/disclaimer':
      return { title: DISCLAIMER.title + SUFFIX, description: DISCLAIMER.description }
    case '/author-whitson-rao':
      return { title: `${AUTHOR.name} – ${AUTHOR.jobTitle}` + SUFFIX, description: AUTHOR.metaDescription, pageType: 'ProfilePage' }
    case '/guides':
      return {
        title: t('guidesMetaTitle', 'Screen Testing & Monitor Guides') + SUFFIX,
        description: t(
          'guidesMetaDesc',
          'Step-by-step guides to dead pixel testing, monitor cleaning, screen uniformity, OLED burn-in prevention and using your screen as a light.',
        ),
      }
    case '/backgrounds': {
      const category = new URLSearchParams(search).get('category') ?? ''
      const { metaTitle, metaDescription } = backgroundText(language).index
      const [title, description] = (language === 'en' && BACKGROUND_CATEGORY_META[category]) || [metaTitle, metaDescription]
      return { title: title + SUFFIX, description }
    }
    case '/screen-problems':
      return {
        title: articlePageText(language).problemsMetaTitle + SUFFIX,
        description: articlePageText(language).problemsMetaDescription,
      }
    case '/glossary':
      return {
        title: articlePageText(language).glossaryMetaTitle + SUFFIX,
        description: articlePageText(language).glossaryMetaDescription,
      }
  }

  const hub = getHub(cleanPath)
  if (hub) {
    if (language === 'en') return { title: hub.metaTitle, description: hub.metaDescription }
    const custom = HUB_META_TITLES[language]?.[hub.path]
    const [name, description] =
      hub.group === 'colors' ? COLOR_HUB_NAMES[language] : [getLocalizedCategory(getCategory(hub.group), language).name, getLocalizedCategory(getCategory(hub.group), language).description]
    return { title: withSuffix(custom ?? t('toolMetaTitle', '{name} – Free Online, No Sign-Up').replace('{name}', name)), description }
  }

  if (cleanPath.startsWith('/guides/')) {
    const guide = getGuideBySlug(cleanPath.slice('/guides/'.length), language)
    return guide ? { title: withSuffix(guide.metaTitle), description: guide.metaDescription, ogType: 'article' } : notFound()
  }
  if (cleanPath.startsWith('/backgrounds/')) {
    const bg = getBackground(cleanPath.slice('/backgrounds/'.length), language)
    return bg ? { title: withSuffix(bg.metaTitle), description: bg.metaDescription } : notFound()
  }
  if (cleanPath.startsWith('/screen-problems/')) {
    const problem = getProblem(cleanPath.slice('/screen-problems/'.length), language)
    return problem ? { title: withSuffix(problem.metaTitle), description: problem.metaDescription, ogType: 'article' } : notFound()
  }
  if (cleanPath.startsWith('/glossary/')) {
    const term = getTerm(cleanPath.slice('/glossary/'.length), language)
    return term ? { title: withSuffix(term.metaTitle), description: term.metaDescription, ogType: 'article' } : notFound()
  }

  const slug = cleanPath.slice(1)
  const color = getColorBySlug(slug)
  if (color) {
    const english = language === 'en' ? TOOL_META[`${color.id}-screen`] : undefined
    if (english) return { title: english[0], description: english[1] }
    const name =
      TOOL_TRANSLATIONS[language]?.[`${color.id}-screen`]?.name ??
      `${t(color.id, color.name)} ${t('colorScreenSuffix', 'Screen')}`
    return {
      title: t('colorMetaTitle', '{name} – Free Fullscreen {name} Tool').replaceAll('{name}', name) + SUFFIX,
      description: getColorPageContent(color.id, language).description,
    }
  }

  const tool = TOOLS.find((item) => item.slug === slug)
  if (tool) {
    const localized = getLocalizedTool(tool, language)
    // English tool pages have hand-written titles; other languages use the translated tool name.
    const english = language === 'en' ? TOOL_META[slug] : undefined
    if (english) return { title: english[0], description: english[1] }
    const title = t('toolMetaTitle', '{name} – Free Online Screen Tool').replace('{name}', toolH1(slug, language, localized.name))
    return { title: withSuffix(title), description: localized.description }
  }

  return notFound()
}

/** Lengthens very short descriptions with a localized one-line summary of what the site offers. */
function completeDescription(description: string, language: LanguageCode): string {
  if (description.length >= 110) return description
  const tail = translator(language)('metaTail', 'Free, no sign-up, works in any browser.')
  const base = /[.!?…]$/.test(description) ? description : `${description}.`
  const longer = `${base} ${tail}`
  return longer.length <= 160 ? longer : description
}

/** Utility pages with nothing to rank for: crawlable (links are followed) but kept out of the index. */
const NOINDEX_PATHS = new Set(['/feedback'])

const SECTION_NAMES: Record<string, string> = {
  '/guides': 'Guides', // localized below via the "guides" UI string
  '/backgrounds': 'Backgrounds',
  '/screen-problems': 'Screen Problems',
  '/glossary': 'Glossary',
  '/about': 'About',
  '/contact': 'Contact',
  '/feedback': 'Feedback',
  '/privacy-policy': 'Privacy Policy',
  '/terms': 'Terms of Use',
  '/disclaimer': 'Disclaimer',
  '/author-whitson-rao': 'Whitson Rao',
}

/** Home → section → page, for sections, articles and static pages. Undefined elsewhere. */
function breadcrumbTrail(path: string, title: string, language: LanguageCode): { name: string; path: string }[] | undefined {
  const home = { name: translationsFor(language).home || 'Home', path: '/' }
  const hub = getHub(path)
  // Hub pages render their own visible breadcrumb (with its markup), so none is added here.
  if (hub) return undefined
  const section = Object.keys(SECTION_NAMES).find((prefix) => path === prefix || path.startsWith(`${prefix}/`))
  if (!section) return undefined
  const sectionCrumb = { name: (section === '/guides' && translationsFor(language).guides) || (section === '/screen-problems' && translationsFor(language).screenProblems) || (section === '/glossary' && translationsFor(language).glossary) || (section === '/backgrounds' && translationsFor(language).backgrounds) || SECTION_NAMES[section], path: section }
  if (path === section) return [home, sectionCrumb]
  // Article pages (a background, problem, term or guide) get no breadcrumb markup. Google shows a trail
  // without its last step, so it would only ever show the section ("› Backgrounds"); without it Google
  // shows the URL, which carries the page keyword ("› backgrounds › graph-paper").
  return undefined
}

/** Old guide and background slugs still resolve; they point their canonical at the real URL. */
function resolveAlias(cleanPath: string): string {
  if (cleanPath.startsWith('/guides/')) {
    const guide = getGuideBySlug(cleanPath.slice('/guides/'.length))
    if (guide) return `/guides/${guide.slug}`
  }
  if (cleanPath.startsWith('/backgrounds/')) {
    const bg = getBackgroundBySlug(cleanPath.slice('/backgrounds/'.length))
    if (bg) return `/backgrounds/${bg.slug}`
  }
  return cleanPath
}

export function getPageSeo(cleanPath: string, search: string, language: LanguageCode): PageSeo {
  const resolved = resolveMeta(cleanPath, search, language)
  const meta = { ...resolved, title: withSuffix(resolved.title), description: completeDescription(resolved.description, language) }
  const englishOnly = isEnglishOnlyPath(cleanPath)
  const canonicalPath = CANONICAL_ALIASES[cleanPath] ?? resolveAlias(cleanPath)
  const canonicalLang: LanguageCode = englishOnly ? 'en' : language
  const canonical = `${SITE_URL}${getLocalizedPath(canonicalPath, canonicalLang)}`

  const locales = pageLocales(canonicalPath)
  // A tool page not yet translated into this language stays out of the index (it would be thin).
  const untranslated = !locales.includes(language)
  const alternates: Alternate[] =
    meta.notFound || englishOnly || untranslated || locales.length < 2
      ? []
      : [
          ...locales.map((locale) => ({
            hreflang: locale === 'pt-br' ? 'pt-BR' : locale,
            href: `${SITE_URL}${getLocalizedPath(canonicalPath, locale)}`,
          })),
          // x-default is the English page, only while that page is indexed.
          ...(locales.includes('en') ? [{ hreflang: 'x-default', href: `${SITE_URL}${getLocalizedPath(canonicalPath, 'en')}` }] : []),
        ]

  const jsonLd: Record<string, unknown>[] = []
  if (cleanPath === '/') {
    jsonLd.push(
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: siteConfig.name,
        url: `${SITE_URL}/`,
        description: siteConfig.description,
        inLanguage: SUPPORTED_LOCALES.map((locale) => (locale === 'pt-br' ? 'pt-BR' : locale)),
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: siteConfig.name,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/apple-icon.png`,
        email: siteConfig.contactEmail,
        founder: { '@type': 'Person', '@id': `${SITE_URL}${AUTHOR.path}/#person`, name: AUTHOR.name, url: `${SITE_URL}${AUTHOR.path}/` },
        sameAs: SOCIAL_PROFILES.map((profile) => profile.url),
      },
    )
  }

  // Breadcrumbs for section and hub pages only (see breadcrumbTrail); tool, color and article pages send none.
  const crumbs = breadcrumbTrail(canonicalPath, resolved.title, language)
  if (crumbs) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${SITE_URL}${getLocalizedPath(crumb.path, canonicalLang)}`,
      })),
    })
  }

  if (meta.pageType) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': meta.pageType,
      name: meta.title,
      description: meta.description,
      url: canonical,
      inLanguage: language === 'pt-br' ? 'pt-BR' : language,
      isPartOf: { '@type': 'WebSite', name: siteConfig.name, url: `${SITE_URL}/` },
    })
  }

  return {
    title: meta.title,
    description: meta.description,
    canonical,
    alternates,
    robots: meta.notFound || NOINDEX_PATHS.has(cleanPath) || untranslated ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    ogType: meta.ogType ?? 'website',
    // Every page has its own card (built by src/pages/og/[key].png.ts); translations share the English one.
    ogImage: meta.notFound ? OG_IMAGE : `${SITE_URL}/og/${ogImageKey(canonicalPath)}.png`,
    lang: language,
    notFound: Boolean(meta.notFound),
    jsonLd,
  }
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** JSON for a <script type="application/ld+json"> body, safe against `</script>` in strings. */
export const jsonLdText = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

const OG_LOCALES: Record<LanguageCode, string> = {
  en: 'en_US', es: 'es_ES', 'pt-br': 'pt_BR', de: 'de_DE', fr: 'fr_FR', it: 'it_IT', nl: 'nl_NL', id: 'id_ID', tr: 'tr_TR',
}

/** The <head> tags for a page, as HTML. Used by the prerenderer. */
export function renderHeadTags(seo: PageSeo): string {
  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="robots" content="${seo.robots}" />`,
    `<link rel="canonical" href="${seo.canonical}" />`,
    ...seo.alternates.map((alt) => `<link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`),
    `<meta property="og:site_name" content="${siteConfig.name}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${seo.canonical}" />`,
    `<meta property="og:image" content="${seo.ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${OG_LOCALES[seo.lang]}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.ogImage}" />`,
    ...seo.jsonLd.map((data) => `<script type="application/ld+json" data-seo>${jsonLdText(data)}</script>`),
  ]
  return tags.join('\n    ')
}

/** Every indexable route, without a locale prefix. */
export function getAllRoutes(): string[] {
  return [
    '/',
    '/tools',
    '/about',
    '/contact',
    '/feedback',
    '/privacy-policy',
    '/terms',
    '/disclaimer',
    '/author-whitson-rao',
    ...HUBS.map((hub) => hub.path),
    ...SCREEN_COLORS.filter((color) => color.path !== '/').map((color) => color.path),
    ...TOOLS.filter((tool) => !tool.swatch).map((tool) => `/${tool.slug}`),
    '/guides',
    ...GUIDES.map((guide) => `/guides/${guide.slug}`),
    '/backgrounds',
    ...BACKGROUND_ITEMS.map((item) => `/backgrounds/${item.slug}`),
    '/screen-problems',
    ...SCREEN_PROBLEMS.map((item) => `/screen-problems/${item.slug}`),
    '/glossary',
    ...GLOSSARY_ITEMS.map((item) => `/glossary/${item.slug}`),
  ]
}

export { LEGACY_REDIRECTS } from './legacy-redirects'

/**
 * Legacy URLs that still work. They are prerendered, canonicalize to the real page and stay out of the sitemap.
 * (Old English guide slugs used to be here too; they now 301, see legacy-redirects.)
 * Old background slugs only exist as English pages; in other languages they 301 (see legacy-redirects).
 */
export function getAliasRoutes(language: LanguageCode): string[] {
  return [
    ...(language === 'en' ? BACKGROUND_ITEMS.flatMap((item) => (item.aliases ?? []).map((slug) => `/backgrounds/${slug}`)) : []),
  ]
}

/** Routes that belong in the sitemap for a locale: translated pages, minus canonical aliases. */
export function getIndexableRoutes(language: LanguageCode): string[] {
  return getAllRoutes().filter(
    (path) => !(path in CANONICAL_ALIASES) && !NOINDEX_PATHS.has(path) && pageLocales(path).includes(language),
  )
}
