'use client'

import { tx } from '@/lib/tx'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Maximize, Play, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { isTypingTarget, useFullscreen } from './use-fullscreen'
import { InRowContext, PanelContext } from './controls'
import { useTranslation } from '@/lib/i18n'
import { SIDEBAR_STAGE, STAGE_SIZE, TOOL_FIT_WIDTH, TOOL_STAGE, TOOL_PAGE_STAGE, StageDock, StageTitle, useStageHeading } from '@/components/screen-stage/stage-parts'

const HINT_DURATION_MS = 2500

type StageState = { isFullscreen: boolean; exit: () => void }

type ToolStageProps = {
  label: string
  /** Controls rendered in the dock under the stage. */
  controls?: ReactNode
  /** Tone of the stage content, used for overlay contrast. */
  tone?: 'light' | 'dark'
  className?: string
  style?: CSSProperties
  /** Hide the "Simulation" disclosure for non-simulation tools. */
  badge?: string
  /** Disable the F shortcut when a tool uses the keyboard for its own input. */
  disableShortcut?: boolean
  onStageClick?: (event: React.MouseEvent<HTMLDivElement>) => void
  /**
   * For tools with their own top bar (meeting screens): keep a band at the top of the stage for the
   * page title so it never covers the tool. The band disappears in fullscreen.
   */
  reserveHeadingSpace?: boolean
  /** Double-click or double-tap toggles fullscreen; a single click still reaches onStageClick. */
  doubleClickFullscreen?: boolean
  /** Compact layout: fixed stage size (same for every tool) and the controls on one row; extras go in a MoreMenu. */
  compact?: boolean
  /**
   * Screen tests: the bar under the stage holds the basic options and a "Start test" button (opens fullscreen)
   * instead of Fullscreen; in fullscreen an options panel shows every option, the basic ones plus `testOptions`.
   */
  test?: boolean
  /** Screen tests: the advanced options, shown only in the fullscreen options panel. */
  testOptions?: ReactNode
  children: ReactNode | ((state: StageState) => ReactNode)
}

export function ToolStage({
  label,
  controls,
  tone = 'dark',
  className,
  style,
  badge,
  disableShortcut,
  onStageClick,
  reserveHeadingSpace,
  doubleClickFullscreen,
  compact: compactProp,
  test = false,
  testOptions,
  children,
}: ToolStageProps) {
  const { t } = useTranslation()
  const heading = useStageHeading()
  // Studio layout: the title sits above the stage (drawn by the page), so no title band or overlay here.
  const studio = Boolean(heading?.studio)
  const attached = Boolean(heading?.attached)
  // Sidebar layout: the controls go in a settings card beside the stage (screen tests keep their own bar).
  // Screen tests too: their card holds every option, basic and advanced, and ends in Start test.
  const sidebar = Boolean(heading?.sidebar)
  // Every tool page uses the compact layout (fixed stage size, one row of controls, extras in More).
  const compact = compactProp ?? studio
  const titleBand = Boolean(reserveHeadingSpace && heading && !studio)
  // Tools with their own toolbars (meeting screens): in the studio layout keep the stage clear of our overlays.
  const clearStage = studio && Boolean(reserveHeadingSpace)
  // Sidebar layout with the tool's own bars (meeting screens): the card has Go fullscreen, so the corner button would only cover their buttons.
  const ownBars = sidebar && Boolean(reserveHeadingSpace)
  const { ref, isFullscreen, isFallback, enter, exit, toggle } = useFullscreen()
  // One row of controls on every screen: when the row would wrap, tighten it step by step (data-tight, styles in
  // index.css): Fullscreen as an icon, then icon-only buttons, smaller gaps, and on phones no Fullscreen button and option
  // groups that scroll sideways.
  const barRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const bar = barRef.current
    if (!bar || typeof ResizeObserver === 'undefined') return
    const items = (el: Element): Element[] =>
      [...el.children].flatMap((child) => (getComputedStyle(child).display === 'contents' ? items(child) : (child as HTMLElement).offsetWidth ? [child] : []))
    const fits = () => {
      const middles = items(bar).map((el) => {
        const box = el.getBoundingClientRect()
        return box.top + box.height / 2
      })
      // Overflow is judged from the row's own items, not scrollWidth, so an open pop-up (More) never counts as overflow.
      const inner = bar.getBoundingClientRect()
      const padRight = parseFloat(getComputedStyle(bar).paddingRight) || 0
      const overflows = items(bar).some((el) => el.getBoundingClientRect().right > inner.right - padRight + 1)
      return (middles.length === 0 || Math.max(...middles) - Math.min(...middles) < 12) && !overflows &&
        // A slider squeezed below a usable track counts as not fitting.
        [...bar.querySelectorAll<HTMLInputElement>('input[type=range]')].every((input) => input.offsetWidth >= 80)
    }
    let width = -1
    let frame = 0
    const check = (force = false) => {
      if (!force && bar.clientWidth === width) return
      width = bar.clientWidth
      for (const level of ['0', '1', '2', '3', '4', '5']) {
        bar.dataset.tight = level
        if (level === '5' || fits()) break
      }
      // Icon-only buttons still name themselves on hover.
      if ((bar.dataset.tight ?? '0') >= '2')
        for (const button of bar.querySelectorAll<HTMLButtonElement>('button:not([title])')) {
          const label = button.textContent?.trim()
          if (label) button.title = label
        }
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => check(true))
    }
    check(true)
    // Web fonts change label widths after the first paint: fit again once they're in.
    document.fonts?.ready.then(schedule)
    // Re-fit in the next frame, not inside the observer callback: changing data-tight there resizes the bar again
    // and WebKit reports "ResizeObserver loop completed with undelivered notifications".
    let resizeFrame = 0
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(() => check())
    })
    resize.observe(bar)
    // A rotation or window resize can show or hide labels (breakpoints) while the bar keeps its width: re-fit anyway.
    window.addEventListener('resize', schedule)
    // Labels that change (Start → Pause) can change the fit.
    const mutations = new MutationObserver((records) => {
      // Opening or editing a pop-up panel doesn't change the row.
      const inPopover = (record: MutationRecord) => {
        if ((record.target instanceof Element ? record.target : record.target.parentElement)?.closest('[data-popover]')) return true
        // The panel itself being added or removed (a text change has no added/removed nodes, so it still counts).
        const nodes = [...record.addedNodes, ...record.removedNodes]
        return nodes.length > 0 && nodes.every((node) => node instanceof Element && node.matches('[data-popover]'))
      }
      if (records.every(inPopover)) return
      schedule()
    })
    mutations.observe(bar, { subtree: true, childList: true, characterData: true })
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      window.removeEventListener('resize', schedule)
      resize.disconnect()
      mutations.disconnect()
    }
  }, [compact, studio, isFullscreen])
  // Measure the control dock so the stage can leave room for it above the fold (see TOOL_STAGE).
  const dockRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const dock = dockRef.current
    if (!studio || compact || !dock || typeof ResizeObserver === 'undefined') return
    const root = document.documentElement
    const update = () => root.style.setProperty('--dock-h', `${Math.ceil(dock.getBoundingClientRect().height) + 12}px`)
    // Next frame, so the CSS variable never changes layout inside the observer callback (WebKit loop warning).
    let frame = 0
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    })
    observer.observe(dock)
    update()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      root.style.removeProperty('--dock-h')
    }
  }, [studio, compact])

  // The rating row under the tool matches the stage width (--tool-w).
  useEffect(() => {
    const stage = ref.current as HTMLElement | null
    if (!studio || !stage || typeof ResizeObserver === 'undefined') return
    const root = document.documentElement
    const update = () => {
      if (!document.fullscreenElement) root.style.setProperty('--tool-w', `${Math.round(stage.getBoundingClientRect().width)}px`)
    }
    let frame = 0
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    })
    observer.observe(stage)
    update()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      root.style.removeProperty('--tool-w')
    }
  }, [studio, ref])
  const [isHintVisible, setIsHintVisible] = useState(false)
  // Screen tests: the fullscreen options panel stays open while the pointer or focus is in it.
  const [panelActive, setPanelActive] = useState(false)
  const hintTimerRef = useRef<number | undefined>(undefined)

  const revealHint = useCallback(() => {
    setIsHintVisible(true)
    window.clearTimeout(hintTimerRef.current)
    hintTimerRef.current = window.setTimeout(() => setIsHintVisible(false), HINT_DURATION_MS)
  }, [])

  useEffect(() => {
    if (isFullscreen) revealHint()
  }, [isFullscreen, revealHint])

  useEffect(() => () => window.clearTimeout(hintTimerRef.current), [])

  useEffect(() => {
    if (disableShortcut) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target) || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'f' || event.key === 'F') {
        event.preventDefault()
        toggle()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggle, disableShortcut])

  const chipClass =
    tone === 'light'
      ? 'bg-white/70 text-neutral-900 ring-black/10 hover:bg-white/90'
      : 'bg-black/45 text-white ring-white/20 hover:bg-black/60'

  const exitStage = () => void exit()

  // With double-click fullscreen, wait briefly before treating a click as a single click.
  const clickTimerRef = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(clickTimerRef.current), [])
  const handleStageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!doubleClickFullscreen) {
      onStageClick?.(event)
      return
    }
    window.clearTimeout(clickTimerRef.current)
    if (event.detail >= 2) {
      toggle()
      return
    }
    clickTimerRef.current = window.setTimeout(() => onStageClick?.(event), 250)
  }

  const stage = (
      <div className="relative">
        <div
          ref={ref}
          data-rating-anchor=""
          role="region"
          aria-label={tx(label)}
          onMouseMove={isFullscreen ? revealHint : undefined}
          onTouchStart={isFullscreen ? revealHint : undefined}
          onClick={handleStageClick}
          style={style}
          className={cn(
            'relative isolate overflow-hidden',
            doubleClickFullscreen && 'touch-manipulation select-none',
            isFullscreen ? 'h-full w-full' : sidebar ? SIDEBAR_STAGE : studio ? (compact ? TOOL_PAGE_STAGE : TOOL_STAGE) : STAGE_SIZE,
            attached && compact && !sidebar && !isFullscreen && 'rounded-b-none border-b-0 shadow-none',
            isFallback && 'fixed inset-0 z-[100] h-dvh max-h-none rounded-none border-0',
            isFullscreen && !isHintVisible && 'cursor-none',
            className,
          )}
        >
          {/* Always the same wrapper, so entering fullscreen never remounts the tool (camera
              streams and canvases would otherwise be lost); it only drops the title padding. */}
          <div className={titleBand && !isFullscreen ? 'size-full pt-12 sm:pt-14' : 'contents'}>
            {typeof children === 'function' ? children({ isFullscreen, exit: exitStage }) : children}
          </div>

          {badge && (sidebar || !(clearStage && !isFullscreen)) && (
            <span
              className={cn(
                'pointer-events-none absolute z-20 rounded px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ring-1 opacity-70',
                // With a reserved title band the badge sits in it, clear of the tool's own controls.
                (titleBand || ownBars) && !isFullscreen ? 'right-3 top-12' : 'bottom-2 left-2',
                // Meeting screens on phones: no free corner, so the badge would sit on a tile.
                ownBars && !isFullscreen && 'max-sm:hidden',
                chipClass,
              )}
            >
              {typeof badge === 'string' ? tx(badge) : badge}
            </span>
          )}

          {test && isFullscreen && (
            // Every option of the test, basic and advanced, floating at the bottom; it fades with the exit hint
            // and stays while in use. Clicks here never reach the stage (which switches patterns).
            <div
              className={cn(
                'absolute inset-x-0 bottom-4 z-30 flex justify-center px-4 transition-[opacity,visibility] duration-300',
                isHintVisible || panelActive ? 'visible opacity-100' : 'invisible opacity-0',
              )}
              onClick={(event) => event.stopPropagation()}
              onDoubleClick={(event) => event.stopPropagation()}
              onPointerDown={(event) => event.stopPropagation()}
              onPointerEnter={() => setPanelActive(true)}
              onPointerLeave={() => setPanelActive(false)}
              onFocus={() => setPanelActive(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPanelActive(false)
              }}
            >
              <div
                role="group"
                aria-label={t('testOptions', 'Test options')}
                className="flex max-w-[min(100%,1100px)] flex-wrap items-center justify-center gap-x-3 gap-y-2.5 rounded-2xl bg-background/92 px-3 py-2.5 text-foreground shadow-2xl ring-1 ring-black/10 backdrop-blur sm:px-4 sm:py-3 dark:ring-white/10"
              >
                <InRowContext.Provider value={true}>
                  {controls}
                  {testOptions}
                </InRowContext.Provider>
              </div>
            </div>
          )}

          <div
            className={cn(
              // The fullscreen icon sits bottom right on every tool (top right while in fullscreen, beside Esc).
              'absolute right-3 z-30 flex items-center gap-2 transition-opacity duration-300',
              isFullscreen ? 'top-3' : 'bottom-3',
              isFullscreen && !isHintVisible && 'pointer-events-none opacity-0',
              ownBars && !isFullscreen && 'hidden',
            )}
          >
            {isFullscreen && (
              <span className={cn('hidden rounded-full px-3 py-1.5 text-xs ring-1 backdrop-blur sm:inline', chipClass)}>
                {t('pressEscToExit', 'Press Esc to exit')}
              </span>
            )}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                toggle()
              }}
              className={cn(
                'inline-flex size-9 items-center justify-center rounded-full ring-1 backdrop-blur transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                chipClass,
              )}
              aria-label={isFullscreen ? t('exitFullscreen', 'Exit fullscreen') : t('fullscreen', 'Fullscreen')}
            >
              {isFullscreen ? <X className="size-4" aria-hidden="true" /> : <Maximize className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Same title placement as the color screens; it sits outside the stage so fullscreen stays clean. */}
        {heading && !studio && !isFullscreen && (
          <StageTitle title={tx(heading.title)} intro={reserveHeadingSpace ? undefined : heading.intro} tone={tone} scrim={!reserveHeadingSpace} compact={reserveHeadingSpace} />
        )}
      </div>
  )

  if (sidebar)
    // Sidebar layout (prank pages, see ToolPage): the stage on the left and a Settings-style card on the right,
    // exactly as tall as the stage, with every option as a row and Go fullscreen at the bottom.
    return (
      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-6">
        <div className="min-w-0">{stage}</div>
        <div className="min-w-0 lg:relative">
          <section
            aria-label={tx('Settings')}
            className="flex flex-col gap-3 overflow-hidden rounded-[20px] border border-foreground/10 bg-card p-3.5 text-card-foreground shadow-sm lg:absolute lg:inset-0"
          >
            {controls && (
              <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto [&>*]:shrink-0">
                <PanelContext.Provider value={true}>
                  {controls}
                  {test && testOptions}
                </PanelContext.Provider>
              </div>
            )}
            <button
              type="button"
              onClick={toggle}
              className="mt-auto inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-blue-600 text-[15px] font-semibold tracking-[-0.01em] text-white transition-[background-color,transform] duration-200 hover:bg-blue-700 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {test ? <Play className="size-[18px]" aria-hidden="true" /> : <Maximize className="size-[18px]" aria-hidden="true" />}
              {test ? t('startTest', 'Start test') : tx('Go fullscreen')}
            </button>
          </section>
        </div>
      </div>
    )

  return (
    <div>
      {stage}

      {compact && studio ? (
        // Compact: one row, same width as the stage; Fullscreen is the main action, at the end.
        <div ref={barRef} data-tight="0" className={cn(
            'mx-auto flex w-full max-w-[min(100%,calc(53vh*16/9))] flex-wrap items-center gap-x-3 gap-y-2.5 bg-card px-3 py-2.5 text-card-foreground ring-1 ring-black/5 sm:px-4 sm:py-3 dark:ring-white/10',
            // Attached: the bar is the stage's bottom edge, one card with it (square top, shared outline).
            attached
              ? 'rounded-b-2xl border-x border-b border-black/10 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.28)] ring-0 dark:border-white/15'
              : 'mt-3 rounded-2xl shadow-sm',
          )}>
          <InRowContext.Provider value={true}>{controls}</InRowContext.Provider>
          {badge && clearStage && (
            <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground max-sm:hidden">{typeof badge === 'string' ? tx(badge) : badge}</span>
          )}
          <button
            type="button"
            onClick={toggle}
            aria-label={test ? t('startTest', 'Start test') : t('fullscreen', 'Fullscreen')}
            className={cn('tb-fs ml-auto inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-foreground px-4 text-sm font-semibold text-background transition-opacity hover:opacity-90', test && 'tb-start')}
          >
            {test ? <Play className="size-4" aria-hidden="true" /> : <Maximize className="size-4" aria-hidden="true" />}
            <span className="tb-fs-label">{test ? t('startTest', 'Start test') : t('fullscreen', 'Fullscreen')}</span>
          </button>
        </div>
      ) : (
        <div ref={dockRef} className={studio ? cn('mx-auto w-full [--stage-chrome:186px] sm:[--stage-chrome:196px]', TOOL_FIT_WIDTH) : undefined}>
          <StageDock onFullscreen={toggle} iconOnPhone={studio && !clearStage}>
            {clearStage && badge && (
              <span className="self-start rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{typeof badge === 'string' ? tx(badge) : badge}</span>
            )}
            {controls}
          </StageDock>
        </div>
      )}
    </div>
  )
}
