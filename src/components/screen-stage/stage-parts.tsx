'use client'

import { tx } from '@/lib/tx'
import { RatingBadge } from '@/components/tool-rating'
import { createContext, useContext, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Maximize } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTranslation } from '@/lib/i18n'

/**
 * Building blocks shared by every screen page (color screens and tools), so the screen, its
 * title, its controls and the gallery below always sit in the same place and at the same size.
 */

/**
 * Stage size: tall enough to feel immersive, short enough to keep the dock and gallery above the fold.
 * The shadow (a faint glow in dark mode) keeps a white or black screen visible against the page.
 */
export const STAGE_SIZE =
  'h-[36svh] min-h-[240px] w-full rounded-2xl border border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_30px_-8px_rgba(0,0,0,0.22)] dark:border-white/10 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_0_36px_-6px_rgba(255,255,255,0.14)] sm:h-[46vh] md:h-[52vh] md:max-h-[600px] lg:h-[calc(100svh-480px)] lg:min-h-[340px] lg:max-h-[560px]'

/**
 * Studio layout (see src/lib/studio-layout.ts): the soft band behind the tool (full width, no overflow), the
 * width shared by the preview and its controls (YouTube-style, at most 1024px and never taller than ~58vh),
 * and the preview box itself (16:9 from small tablets up; phones keep a usable height for tool controls).
 */
export const STUDIO_BAND =
  'studio-band bg-[var(--band)] py-5 shadow-[0_0_0_100vmax_var(--band)] [--band:#e8ecf1] [clip-path:inset(0_-100vmax)] sm:py-6 dark:[--band:#171a20]'
export const STUDIO_WIDTH = 'max-w-[min(1024px,calc(58vh*16/9))]'
export const STUDIO_STAGE =
  'mx-auto h-[36svh] min-h-[240px] w-full max-w-[min(1024px,calc(58vh*16/9))] rounded-2xl border border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.28)] dark:border-white/15 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_16px_40px_-12px_rgba(0,0,0,0.7)] sm:aspect-video sm:h-auto sm:min-h-0'

/**
 * Tool pages (ad beside the tool): the stage shrinks to leave room for its own control dock, so the tool
 * and its controls both stay above the fold. --dock-h is the measured dock height (set by ToolStage) and
 * --stage-chrome everything else above the fold (header, band padding, title, gaps).
 */
// The floor (720px or the column) stops a loop where a narrower stage makes the dock wrap taller and shrink the stage again.
export const TOOL_FIT_WIDTH =
  'max-w-[max(min(100%,720px),min(100%,calc((100svh-var(--stage-chrome)-var(--dock-h,72px))*16/9)))]'
export const TOOL_STAGE =
  'mx-auto w-full rounded-2xl border border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.28)] dark:border-white/15 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_16px_40px_-12px_rgba(0,0,0,0.7)] [--stage-chrome:186px] h-[max(190px,min(48svh,calc(100svh-var(--stage-chrome)-var(--dock-h,72px))))] sm:aspect-video sm:h-auto sm:min-h-[240px] sm:[--stage-chrome:196px] ' +
  // Same width as the dock; when the dock needs its 720px floor the stage gets a little less tall instead of pushing the dock below the fold.
  'sm:max-h-[calc(100svh-var(--stage-chrome)-var(--dock-h,72px))] ' +
  'sm:max-w-[max(min(100%,720px),min(100%,calc((100svh-var(--stage-chrome)-var(--dock-h,72px))*16/9)))]'

/** Width of the fixed-size stage, its control bar and the rating row (same on colour, tool and background pages). */
export const TOOL_FIXED_WIDTH = 'max-w-[min(100%,calc(59vh*16/9))]'

/** Compact tools: one fixed size for every tool, the same as the colour screens (4:3 on phones, 16:9 from small tablets up). */
export const TOOL_STAGE_FIXED =
  'mx-auto aspect-[4/3] w-full max-w-[min(100%,calc(59vh*16/9))] rounded-2xl border border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.28)] sm:aspect-video dark:border-white/15 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_16px_40px_-12px_rgba(0,0,0,0.7)]'

/** Tool pages only: 10% smaller than TOOL_STAGE_FIXED so the related tools under it start above the fold. */
export const TOOL_PAGE_STAGE = TOOL_STAGE_FIXED.replace('calc(59vh*16/9)', 'calc(53vh*16/9)')

/** Sidebar layout (prank pages): the stage fills its column (about 60% of the page), at most 60vh tall at 16:9. */
export const SIDEBAR_STAGE = TOOL_STAGE_FIXED.replace('calc(59vh*16/9)', 'calc(60vh*16/9)')

/** Page heading that the stage shows on top of itself. Tool pages provide it; ToolStage reads it. */
export type StageHeading = {
  title: string
  intro?: string
  /** Studio layout: the page draws the title above the stage, so the stage shows none of its own. */
  studio?: boolean
  /** Controls bar joined to the bottom of the stage as one piece (tool pages). */
  attached?: boolean
  /** Controls in a settings card beside the stage instead of a bar under it (ToolStage). */
  sidebar?: boolean
}
export const StageHeadingContext = createContext<StageHeading | null>(null)
export const useStageHeading = () => useContext(StageHeadingContext)

export function StageTitle({
  title,
  intro,
  tone,
  scrim,
  aside,
  compact,
}: {
  title: string
  intro?: string
  /** Tone of what is behind the title: light backgrounds get dark text. */
  tone: 'light' | 'dark'
  /** Fade behind the text, for busy tool content (solid colors don't need it). */
  scrim?: boolean
  aside?: ReactNode
  /** Smaller heading that always fits the reserved title band, even on two lines on a phone. */
  compact?: boolean
}) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute left-0 top-0 flex items-start justify-between gap-3 rounded-tl-2xl px-4 pb-6 pt-3 sm:px-6 sm:pt-4',
        // Leave the top-right corner free for the stage's own fullscreen button when there is no aside.
        aside ? 'right-0 rounded-tr-2xl' : 'right-14',
        tone === 'light' ? 'text-neutral-900' : 'text-white',
        scrim && (tone === 'light' ? 'bg-gradient-to-b from-white/80 to-transparent' : 'bg-gradient-to-b from-black/60 to-transparent'),
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <h1
          id="screen-heading"
          className={cn(
            'text-balance font-extrabold tracking-tight',
            compact ? 'text-base leading-6 sm:text-xl sm:leading-7' : 'text-lg leading-6 sm:text-2xl sm:leading-8',
          )}
        >
          {title}
        </h1>
        <RatingBadge tone={tone} />
        </div>
        {intro && <p className="hidden max-w-md text-pretty text-xs leading-snug opacity-85 sm:line-clamp-1 lg:text-[13px]">{intro}</p>}
      </div>
      {aside && <div className="flex shrink-0 flex-col items-end gap-2">{aside}</div>}
    </div>
  )
}

/** Controls row under the stage, always ending with the Fullscreen button. */
export function StageDock({ children, onFullscreen, className, iconOnPhone }: { children?: ReactNode; onFullscreen: () => void; className?: string; /** Phones use the fullscreen icon on the stage instead of this button. */ iconOnPhone?: boolean }) {
  const { t } = useTranslation()
  return (
    <div className={cn('mt-3 flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-2.5 shadow-sm sm:px-4', className)}>
      {children && <div className="flex min-w-0 flex-1 flex-col gap-3">{children}</div>}
      <button
        type="button"
        onClick={onFullscreen}
        className={cn(iconOnPhone && 'max-sm:hidden', 'ml-auto inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-foreground px-4 text-sm font-semibold text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2')}
      >
        <Maximize className="size-4" aria-hidden="true" />
        {t('fullscreen', 'Fullscreen')}
      </button>
    </div>
  )
}

type ArrowTarget = { label: string; href?: string; onSelect: () => void }

/**
 * Previous/next arrows on the stage. With an href they are real links (crawlable, and they open the
 * neighbouring page); `onSelect` runs instead of following the link, e.g. to switch in place.
 */
export function StageArrows({
  prev,
  next,
  tone,
  hidden,
}: {
  prev: ArrowTarget
  next: ArrowTarget
  tone: 'light' | 'dark'
  /** Fade out (e.g. while the cursor is hidden in fullscreen). */
  hidden?: boolean
}) {
  const className = cn(
    'absolute top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full ring-1 backdrop-blur transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 sm:size-12',
    tone === 'light' ? 'bg-black/10 text-neutral-900 ring-black/15 hover:bg-black/20' : 'bg-white/15 text-white ring-white/25 hover:bg-white/25',
    hidden && 'pointer-events-none opacity-0',
  )
  const arrow = (target: ArrowTarget, side: 'left' | 'right') => {
    const Icon = side === 'left' ? ChevronLeft : ChevronRight
    const position = side === 'left' ? 'left-2 sm:left-4' : 'right-2 sm:right-4'
    const handle = (event: React.MouseEvent) => {
      event.preventDefault()
      event.stopPropagation()
      target.onSelect()
    }
    return target.href ? (
      <a href={target.href} onClick={handle} onDoubleClick={(event) => event.stopPropagation()} aria-label={tx(target.label)} title={tx(target.label)} className={cn(className, position)}>
        <Icon className="size-5 sm:size-6" aria-hidden="true" />
      </a>
    ) : (
      <button type="button" onClick={handle} onDoubleClick={(event) => event.stopPropagation()} aria-label={tx(target.label)} title={tx(target.label)} className={cn(className, position)}>
        <Icon className="size-5 sm:size-6" aria-hidden="true" />
      </button>
    )
  }
  return (
    <>
      {arrow(prev, 'left')}
      {arrow(next, 'right')}
    </>
  )
}

