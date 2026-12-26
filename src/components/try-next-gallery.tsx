'use client'

import { tx } from '@/lib/tx'
import { useId, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { TOOLS, getTool, toolPath, type Tool } from '@/lib/tools'
import { getCategory, type ToolCategoryId } from '@/lib/tool-categories'
import { getLocalizedCategory, getLocalizedTool } from '@/lib/localized-tools'
import { useTranslation } from '@/lib/i18n'
import { byKeywordVolume, linkLabelEn } from '@/lib/link-priority'
import { ChevronRight, Drama, LayoutGrid, Lightbulb, ListChecks, MonitorPlay, Sparkles, Timer } from 'lucide-react'
import { LiveThumb, hasLiveThumb } from './live-thumb'

/** Gallery tabs: solid colors get their own tab, split out of the screen-tests category. */
export type GalleryTabId = 'colors' | ToolCategoryId

const TAB_ORDER: readonly GalleryTabId[] = ['colors', 'screen-tests', 'utilities', 'fake-screens', 'screensavers', 'light-sound', 'effects']

const BARS =
  'linear-gradient(90deg, #c0c0c0 0 14%, #c0c000 14% 28%, #00c0c0 28% 42%, #00c000 42% 57%, #c000c0 57% 71%, #c00000 71% 85%, #0000c0 85%)'
const STATIC = 'repeating-linear-gradient(45deg, #8a8a8a 0 1px, #2b2b2b 1px 3px)'

/** CSS backgrounds that hint at what each tool looks like. Tools without one fall back to their icon. */
const THUMBS: Record<string, string> = {
  'dead-pixel-test': 'radial-gradient(circle at 62% 40%, #fff 0 1.5px, transparent 2.5px), #000',
  'monitor-test': BARS,
  'oled-gray-test': '#3f3f3f',
  'oled-burn-in-test': 'repeating-linear-gradient(90deg, #3a3a3a 0 10px, #262626 10px 20px)',
  'screen-color-test': 'linear-gradient(90deg, #f00 0 33%, #0f0 33% 66%, #00f 66%)',
  'screen-resolution-test': 'repeating-conic-gradient(#000 0 25%, #fff 0 50%) 0 0 / 6px 6px',
  'touch-screen-test': 'radial-gradient(circle at 35% 45%, #38bdf8 0 6px, transparent 7px), radial-gradient(circle at 65% 55%, #f472b6 0 6px, transparent 7px), #0b0f14',
  'screen-refresh-rate-test': 'repeating-linear-gradient(90deg, #38bdf8 0 3px, #0a0a0a 3px 8px)',
  'monitor-ghosting-test': 'linear-gradient(#1f1f1f 0 33%, #7f7f7f 33% 66%, #cfcfcf 66%)',
  'frame-rate-test': 'linear-gradient(#0b0b0f 0 50%, #111118 50%)',
  'screen-burn-in-test': '#808080',
  'zoom-lighting': 'radial-gradient(circle at 50% 45%, #fffaf0, #ffd59a)',
  'ring-light': 'radial-gradient(circle, transparent 0 30%, #fff7ea 32% 46%, transparent 48%), #111',
  'pomodoro-timer': '#b91c1c',
  'contrast-checker': 'linear-gradient(135deg, #111 0 50%, #fff 50%)',
  'visual-noise': 'repeating-linear-gradient(-45deg, #5a5a5a 0 1px, #1f1f1f 1px 2px)',
  'white-noise-generator': STATIC,
  'pink-noise-generator': 'radial-gradient(circle at 30% 30%, #8a4f72, transparent 60%), #3a1f33',
  'brown-noise-generator': 'radial-gradient(circle at 30% 30%, #6b4a2f, transparent 60%), #24170f',
  'color-cycle': 'conic-gradient(#f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)',
  'gradient-screen': 'linear-gradient(135deg, #6d28d9, #f97316)',
  'matrix-screensaver': '#02130a',
  'flip-clock-screensaver': '#111',
  'dvd-screensaver': '#0b0b18',
  'motivational-quote-screensaver': 'linear-gradient(135deg,#0f172a,#1e1b4b)',
  'countdown-timer': '#1e3a8a',
  'new-year-countdown': 'radial-gradient(ellipse at top,#1e2a5a,#03040a)',
  stopwatch: '#000',
  'fake-windows-11-update': '#1b1b1f',
  'fake-windows-xp-update': '#003399',
  'fake-windows-xp-boot': '#000',
}

const GLYPHS: Record<string, string> = {
  'matrix-screensaver': '01',
  'flip-clock-screensaver': '12:45',
  'pomodoro-timer': '25:00',
  'screen-refresh-rate-test': 'Hz',
  'frame-rate-test': 'FPS',
  'hacked-screen': 'HACKED',
  'dvd-screensaver': 'DVD',
  'motivational-quote-screensaver': '“ ”',
  'countdown-timer': '05:00',
  'new-year-countdown': '10',
  stopwatch: '00:42',
  'fake-windows-11-update': '…',
  'fake-windows-xp-boot': '▮▮▮',
}

function tabOf(tool: Tool): GalleryTabId {
  return tool.swatch ? 'colors' : tool.category
}

export function defaultTabFor(slug: string): GalleryTabId {
  const tool = TOOLS.find((item) => item.slug === slug)
  // On a color page, nudge people toward the tests rather than colors they can already pick.
  if (!tool || tool.swatch) return 'screen-tests'
  return tool.category
}

/**
 * A tab only ever shows its own category. The current tool's related tools (same category) come first,
 * then the rest of the category; each group ordered by the search volume of the page's H1 keyword.
 */
function tilesFor(tab: GalleryTabId, currentSlug: string): Tool[] {
  const current = TOOLS.find((item) => item.slug === currentSlug)
  const related = new Set((current?.related ?? []).map((slug) => getTool(slug).slug))
  const inTab = byKeywordVolume(TOOLS.filter((tool) => tabOf(tool) === tab && tool.slug !== currentSlug))
  return [...inTab.filter((tool) => related.has(tool.slug)), ...inTab.filter((tool) => !related.has(tool.slug))]
}

export function ToolThumb({ tool, className }: { tool: Tool; className?: string }) {
  // Prank screens are little scenes, drawn as files in public/thumbs (made by dev-tools/prank-thumbs.py).
  const isPrank = tool.category === 'fake-screens'
  const background = isPrank ? `#111 url(/thumbs/${tool.slug}.svg) center / cover` : tool.swatch ?? THUMBS[tool.slug]
  const { t } = useTranslation()
  const glyph = tool.slug === 'hacked-screen' ? t('hackedGlyph', GLYPHS[tool.slug]) : GLYPHS[tool.slug]
  const Icon = tool.icon
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex items-center justify-center overflow-hidden rounded-lg ring-1 ring-inset ring-black/10',
        !background && 'bg-gradient-to-b from-background to-muted text-foreground',
        className,
      )}
      style={background ? { background } : undefined}
    >
      {glyph ? (
        // Drawn with CSS content so the glyph never becomes part of the link text.
        <span
          data-glyph={glyph}
          className={cn(
            'font-mono text-[11px] font-bold text-white/90 before:content-[attr(data-glyph)]',
            isPrank && 'mt-[3%] text-[15px] font-black leading-none tracking-tight text-white [text-shadow:1px_0_#ff1f3d,-1px_0_#22d3ee,0_0_8px_#ff1f3d]',
          )}
        />
      ) : !background ? (
        <Icon className="size-5" />
      ) : null}
    </span>
  )
}

const VIDEO_THUMB = 'aspect-video w-full rounded-xl shadow-sm transition-transform group-hover:-translate-y-0.5 group-hover:shadow-md'

export function TryNextGallery({
  currentSlug,
  defaultTab,
  className,
  video = false,
  toolLayout = false,
}: {
  currentSlug: string
  defaultTab?: GalleryTabId
  className?: string
  /** YouTube-style tiles: a 16:9 rounded thumbnail with the title under it (studio layout test). */
  video?: boolean
  /** Tool pages: animated thumbnails, category buttons under the tiles and the all-tools link last. */
  toolLayout?: boolean
}) {
  const { t, language } = useTranslation()
  const [tab, setTab] = useState<GalleryTabId>(defaultTab ?? defaultTabFor(currentSlug))
  const baseId = useId()
  // Tool pages put the category buttons under the tiles: keep the tallest panel height seen so far, so a
  // category with fewer tools never pulls the buttons up from under the pointer.
  const panelRef = useRef<HTMLDivElement>(null)
  const [panelMinHeight, setPanelMinHeight] = useState(0)
  const selectTab = (id: GalleryTabId) => {
    if (toolLayout) setPanelMinHeight((height) => Math.max(height, panelRef.current?.offsetHeight ?? 0))
    setTab(id)
  }
  const tiles = useMemo(() => tilesFor(tab, currentSlug).slice(0, 12), [tab, currentSlug])

  const tabLabel = (id: GalleryTabId) =>
    id === 'colors' ? t('colorsTab', 'Colors') : getLocalizedCategory(getCategory(id), language).navLabel

  return (
    // A labelled navigation block with a styled label, not an H2: the same on every page, so each page's
    // first H2 stays its own content. Screen readers still announce it as a named navigation landmark.
    <nav aria-labelledby={`${baseId}-heading`} className={cn('flex flex-col gap-3', className)}>
      {toolLayout ? (
        <>
        <p id={`${baseId}-heading`} className="text-base font-bold tracking-tight sm:text-lg">
          {defaultTabFor(currentSlug) === 'screen-tests' ? t('keepTesting', 'Keep testing your display') : t('tryNext', 'Try next')}
        </p>
      <div ref={panelRef} id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${tab}`} style={panelMinHeight ? { minHeight: panelMinHeight } : undefined}>
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6 max-sm:[&>li:nth-child(n+10)]:hidden">
          {tiles.map((tool) => (
            <li key={tool.slug}>
              <Link
                href={toolPath(tool.slug)}
                className={cn(
                  'group flex h-full flex-col transition-all focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0',
                  video ? 'gap-2 rounded-xl' : 'gap-1.5 rounded-xl border bg-card p-1.5 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-md',
                )}
              >
                {toolLayout && hasLiveThumb(tool.slug) ? <LiveThumb tool={tool} className={VIDEO_THUMB} /> : (
                  <ToolThumb tool={tool} className={video ? VIDEO_THUMB : 'h-12 w-full sm:h-14'} />
                )}
                <span className={cn('line-clamp-2 text-xs font-semibold leading-snug sm:text-[13px]', video ? 'px-0.5' : 'px-1 pb-0.5')}>
                  {language === 'en' ? linkLabelEn(tool.slug, tool.name) : getLocalizedTool(tool, language).name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div
        role="tablist"
        aria-label={t('toolCategories', 'Tool categories')}
        className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TAB_ORDER.map((id) => {
          const selected = id === tab
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              onClick={() => selectTab(id)}
              className={cn(
                'h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                selected
                  ? 'bg-foreground text-background'
                  : 'border border-border bg-background text-foreground/80 hover:bg-accent',
              )}
            >
              {tabLabel(id)}
            </button>
          )
        })}
      </div>

          <div className="flex justify-end">
        <Link href="/tools" className="shrink-0 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400">
          {t('allToolsLink', 'All 50+ tools →')}
        </Link>
          </div>
        </>
      ) : (
        <>
      <div className="flex items-baseline justify-between gap-3">
        <p id={`${baseId}-heading`} className="text-base font-bold tracking-tight sm:text-lg">
          {defaultTabFor(currentSlug) === 'screen-tests' ? t('keepTesting', 'Keep testing your display') : t('tryNext', 'Try next')}
        </p>
        <Link href="/tools" className="shrink-0 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400">
          {t('allToolsLink', 'All 50+ tools →')}
        </Link>
      </div>

      <div
        role="tablist"
        aria-label={t('toolCategories', 'Tool categories')}
        className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TAB_ORDER.map((id) => {
          const selected = id === tab
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              onClick={() => selectTab(id)}
              className={cn(
                'h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                selected
                  ? 'bg-foreground text-background'
                  : 'border border-border bg-background text-foreground/80 hover:bg-accent',
              )}
            >
              {tabLabel(id)}
            </button>
          )
        })}
      </div>

      <div ref={panelRef} id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${tab}`} style={panelMinHeight ? { minHeight: panelMinHeight } : undefined}>
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6 max-sm:[&>li:nth-child(n+10)]:hidden">
          {tiles.map((tool) => (
            <li key={tool.slug}>
              <Link
                href={toolPath(tool.slug)}
                className={cn(
                  'group flex h-full flex-col transition-all focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0',
                  video ? 'gap-2 rounded-xl' : 'gap-1.5 rounded-xl border bg-card p-1.5 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-md',
                )}
              >
                {toolLayout && hasLiveThumb(tool.slug) ? <LiveThumb tool={tool} className={VIDEO_THUMB} /> : (
                  <ToolThumb tool={tool} className={video ? VIDEO_THUMB : 'h-12 w-full sm:h-14'} />
                )}
                <span className={cn('line-clamp-2 text-xs font-semibold leading-snug sm:text-[13px]', video ? 'px-0.5' : 'px-1 pb-0.5')}>
                  {language === 'en' ? linkLabelEn(tool.slug, tool.name) : getLocalizedTool(tool, language).name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
        </>
      )}
    </nav>
  )
}

/** Homepage side card: a header row (icon box, title, optional action on the right) over its body. */
export function SideCard({ icon: Icon, title, action, className, bodyClassName, children }: { icon: typeof LayoutGrid; title: string; action?: React.ReactNode; className?: string; bodyClassName?: string; children: React.ReactNode }) {
  const id = useId()
  return (
    <nav aria-labelledby={id} className={cn('flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm', className)}>
      <div className="flex items-center gap-2.5 border-b px-3.5 py-1.5">
        <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-lg border bg-background text-primary">
          <Icon className="size-4" />
        </span>
        <p id={id} className="text-[15px] font-semibold tracking-tight">{title}</p>
        {action && <div className="ml-auto">{action}</div>}
      </div>
      <div className={cn('p-3', bodyClassName)}>{children}</div>
    </nav>
  )
}

/**
 * Homepage right column (about 40% beside the tool on desktop, under it on smaller screens):
 * a Colors card (the current screen marked, the other color screens linked) and a More checks card
 * (the top screen tests, with a link to all tools).
 */
/** Side card per tool page kind: its gallery tab, card title, hub link and icon. */
const SIDE_CARDS = {
  pranks: { tab: 'fake-screens', title: ['prankScreens', 'Prank screens'], href: '/prank-screens', icon: Drama },
  tests: { tab: 'screen-tests', title: ['screenTests', 'Screen tests'], href: '/screen-tests', icon: ListChecks },
  // Small categories fill their six tiles from a related category (after the page's own related tools).
  'light-sound': { tab: 'light-sound', fill: 'utilities', title: ['lightSound', 'Light & sound'], href: '/light-and-sound', icon: Lightbulb },
  screensavers: { tab: 'screensavers', fill: 'effects', title: ['screensaversTab', 'Screensavers'], href: '/screensavers', icon: MonitorPlay },
  utilities: { tab: 'utilities', fill: 'light-sound', title: ['onlineTimers', 'Online timers'], href: '/online-timers', icon: Timer },
  effects: { tab: 'effects', fill: 'screensavers', title: ['visualEffects', 'Visual effects'], href: '/visual-effects', icon: Sparkles },
} as const satisfies Record<string, { tab: GalleryTabId; fill?: GalleryTabId; title: readonly [string, string]; href: string; icon: typeof LayoutGrid }>
export type SideVariant = 'checks' | keyof typeof SIDE_CARDS

export function HomeSidePanels({ currentSlug, className, variant = 'checks', row = false }: { currentSlug: string; className?: string; variant?: SideVariant; row?: boolean }) {
  const { t, language } = useTranslation()
  // Same order on every color page; the current color is marked in place.
  const colors = useMemo(() => byKeywordVolume(TOOLS.filter((tool) => tabOf(tool) === 'colors')), [])
  // Bottom card: the top screen tests, or on prank pages the other prank screens with Broken Screen first.
  const checks = useMemo(() => {
    if (variant === 'checks') return tilesFor('screen-tests', currentSlug).slice(0, 6)
    // Most relevant first: this page's related pranks (Broken Screen leading when it is one of them),
    // then the most searched pranks to fill six.
    // Screen test pages do the same with the other screen tests.
    const tab: GalleryTabId = SIDE_CARDS[variant].tab
    const related = (TOOLS.find((tool) => tool.slug === currentSlug)?.related ?? []).filter((slug) => slug !== currentSlug)
    if (variant === 'pranks') related.sort((a, b) => Number(b === 'broken-screen') - Number(a === 'broken-screen'))
    const others = byKeywordVolume(TOOLS.filter((tool) => tabOf(tool) === tab && tool.slug !== currentSlug && !related.includes(tool.slug)))
    const picked = related.map((slug) => TOOLS.find((tool) => tool.slug === slug)).filter((tool): tool is Tool => !!tool && tabOf(tool) === tab)
    const list = [...picked, ...others]
    const fill = 'fill' in SIDE_CARDS[variant] ? (SIDE_CARDS[variant] as { fill: GalleryTabId }).fill : null
    if (list.length < 6 && fill) {
      const crossRelated = related.map((slug) => TOOLS.find((tool) => tool.slug === slug)).filter((tool): tool is Tool => !!tool && tabOf(tool) !== 'colors' && !list.includes(tool))
      const fillers = byKeywordVolume(TOOLS.filter((tool) => tabOf(tool) === fill && tool.slug !== currentSlug && !crossRelated.includes(tool)))
      list.push(...crossRelated, ...fillers)
    }
    return list.slice(0, 6)
  }, [currentSlug, variant])
  const card = variant === 'checks' ? null : SIDE_CARDS[variant]
  const tabCount = useMemo(() => (card ? TOOLS.filter((tool) => tabOf(tool) === card.tab).length : TOOLS.length), [card])
  const nameOf = (tool: Tool) => (language === 'en' ? linkLabelEn(tool.slug, tool.name) : getLocalizedTool(tool, language).name)
  // Color tiles show the color word; " Screen" stays in the link text for screen readers (visually hidden).
  const colorName = (tool: Tool) => {
    const name = nameOf(tool)
    const match = name.match(/^(.*)( Screen)$/)
    return match ? <>{match[1]}<span className="sr-only">{match[2]}</span></> : name
  }
  // Thumbnail labels drop "Fake " and " Prank" on screen; the full name stays in the link text (visually hidden).
  const shortName = (tool: Tool) => {
    const match = nameOf(tool).match(/^(Fake )?(.*?)( Prank)?$/)
    if (!match || (!match[1] && !match[3])) return nameOf(tool)
    return <>{match[1] && <span className="sr-only">{match[1]}</span>}{match[2]}{match[3] && <span className="sr-only">{match[3]}</span>}</>
  }
  const swatch = 'block h-6 w-full shrink-0 lg:h-auto lg:min-h-6 lg:flex-1 rounded-md ring-1 ring-inset ring-black/10 transition-all'
  const label = 'mt-1 block truncate text-center text-xs text-muted-foreground'

  // Under the tool: the colors as one light row of swatches (no card), so the page carries less visual weight.
  if (row && variant === 'checks') {
    return (
      <nav aria-label={t('colorsTab', 'Colors')} className={className}>
        <ul className="grid grid-cols-6 gap-x-2.5 gap-y-3 sm:grid-cols-12">
          {colors.map((tool) => tool.slug === currentSlug ? (
            <li key={tool.slug} aria-current="page">
              <span className="block h-10 rounded-lg ring-2 ring-blue-600 ring-offset-2 ring-offset-background" style={{ background: tool.swatch }} />
              <span className="mt-1.5 block truncate text-center text-xs font-semibold text-blue-700 dark:text-blue-300">{colorName(tool)}</span>
            </li>
          ) : (
            <li key={tool.slug}>
              <Link href={toolPath(tool.slug)} className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2">
                <span className="block h-10 rounded-lg ring-1 ring-inset ring-foreground/20 transition-all group-hover:-translate-y-0.5 group-hover:ring-2 group-hover:ring-foreground/40" style={{ background: tool.swatch }} />
                <span className="mt-1.5 block truncate text-center text-xs font-medium text-foreground/80 group-hover:text-foreground">{colorName(tool)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    )
  }

  // Prank pages in the sidebar layout: the other pranks as one row of thumbnails under the tool, then a link to all of them.
  if (row && card) {
    return (
      <nav aria-label={t(card.title[0], tx(card.title[1]))} className={className}>
        <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-7">
          {checks.map((tool) => (
            <li key={tool.slug} className="min-w-0">
              <Link href={toolPath(tool.slug)} className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2">
                <ToolThumb tool={tool} className="aspect-[2/1] w-full rounded-lg ring-1 ring-inset ring-foreground/15 transition-all group-hover:-translate-y-0.5 group-hover:ring-2 group-hover:ring-foreground/40" />
                <span className="mt-1.5 block truncate text-center text-xs font-medium text-foreground/80 group-hover:text-foreground">{shortName(tool)}</span>
              </Link>
            </li>
          ))}
          <li className="min-w-0">
            <Link href={card.href} className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2">
              <span className="flex aspect-[2/1] items-center justify-center gap-1 rounded-lg bg-foreground/[0.045] text-sm font-semibold text-foreground/80 ring-1 ring-inset ring-foreground/10 transition-colors group-hover:text-foreground group-hover:ring-foreground/30">
                {tx('All')} {tabCount}
                <ChevronRight className="size-4" aria-hidden="true" />
              </span>
              <span className="mt-1.5 block truncate text-center text-xs font-medium text-foreground/80 group-hover:text-foreground">{t(card.title[0], tx(card.title[1]))}</span>
            </Link>
          </li>
        </ul>
      </nav>
    )
  }

  return (
    <div className={cn('flex flex-col gap-3 lg:h-full', className)}>
      {variant === 'checks' && (
      // Color screens: the Colors card alone, filling the column (taller swatches on desktop).
      <SideCard icon={LayoutGrid} title={t('colorsTab', 'Colors')} className="lg:min-h-0 lg:flex-1" bodyClassName="min-h-0 flex-1">
        <ul className="grid grid-cols-4 gap-x-2.5 gap-y-2 lg:h-full lg:grid-rows-3 lg:gap-y-3">
          {colors.map((tool) => tool.slug === currentSlug ? (
            <li key={tool.slug} aria-current="page" className="flex min-h-0 flex-col">
              <span className={cn(swatch, 'ring-2 ring-primary ring-offset-2 ring-offset-card')} style={{ background: tool.swatch }} />
              <span className={cn(label, 'font-semibold text-primary')}>{colorName(tool)}</span>
            </li>
          ) : (
            <li key={tool.slug} className="min-h-0">
              <Link href={toolPath(tool.slug)} className="group flex h-full flex-col rounded-md focus-visible:outline-2 focus-visible:outline-offset-2">
                <span className={cn(swatch, 'group-hover:ring-2 group-hover:ring-foreground/30')} style={{ background: tool.swatch }} />
                <span className={cn(label, 'group-hover:text-foreground')}>{colorName(tool)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </SideCard>
      )}

      {card && (
      <SideCard
        icon={card.icon}
        title={card ? t(card.title[0], tx(card.title[1])) : tx('More checks')}
        className="lg:min-h-0 lg:flex-1"
        bodyClassName="min-h-0 flex-1"
        action={
          <Link
            href={card?.href ?? '/tools'}
            className="flex items-center gap-0.5 rounded-lg border px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            {tx('All')} {tabCount}
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
      >
        <ul
          className={cn(
            'grid grid-cols-3 gap-2 lg:h-full',
            // Prank pages: the card has the whole column, so six bigger tiles in 2 columns (four on short screens).
            variant !== 'checks' ? 'lg:grid-cols-2 lg:grid-rows-3' : 'lg:grid-rows-2 lg:[@media(max-height:860px)]:grid-rows-1',
          )}
        >
          {checks.map((tool, index) => (
            <li key={tool.slug} className={cn('min-h-0', variant === 'checks' && index >= 3 && 'lg:[@media(max-height:860px)]:hidden')}>
              <Link
                href={toolPath(tool.slug)}
                className="group flex h-full flex-col gap-1 rounded-xl border bg-background p-1 transition-all hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:hover:translate-y-0"
              >
                <ToolThumb tool={tool} className="aspect-[2/1] w-full rounded-lg lg:aspect-auto lg:min-h-0 lg:flex-1" />
                {variant !== 'checks' ? (
                  // Prank and test tiles: the full name, never cut off (wraps to two lines when needed).
                  <span className="line-clamp-2 shrink-0 px-1 pb-0.5 text-center text-xs font-medium leading-tight">{nameOf(tool)}</span>
                ) : (
                  <span className="shrink-0 truncate px-0.5 text-center text-[11px] font-medium">{shortName(tool)}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </SideCard>
      )}
    </div>
  )
}
