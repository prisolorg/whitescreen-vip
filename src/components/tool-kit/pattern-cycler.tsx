'use client'

import { tx } from '@/lib/tx'
import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ToolStage } from './tool-stage'
import { StageArrows, useStageHeading } from '@/components/screen-stage/stage-parts'
import { ActionButton, ControlRow, PANEL_ROW, Slider, Toggle } from './controls'
import { isTypingTarget } from './use-fullscreen'
import { useTranslation } from '@/lib/i18n'

export type Pattern = {
  id: string
  label: string
  /** Any CSS `background` value. */
  background: string
  backgroundSize?: string
  tone?: 'light' | 'dark'
  /** Optional chip color for the picker. */
  swatch?: string
}

type PatternCyclerProps = {
  label: string
  patterns: readonly Pattern[]
  autoCycle?: { defaultSeconds: number; min: number; max: number; step?: number }
  showGridOption?: boolean
  note?: string
}

const GRID_OVERLAY =
  'repeating-linear-gradient(0deg, rgba(255,0,0,.55) 0 1px, transparent 1px 12.5%), repeating-linear-gradient(90deg, rgba(255,0,0,.55) 0 1px, transparent 1px 12.5%)'

/** Column span for a long-named last tile, keyed by the number of tiles mod 6 (3 columns, or 2 on phones). */
const LAST_TILE_SPAN: Record<number, string> = {
  0: '',
  1: 'col-span-3 max-sm:col-span-2',
  2: 'col-span-2 max-sm:col-span-1',
  3: 'max-sm:col-span-2',
  4: 'col-span-3 max-sm:col-span-1',
  5: 'col-span-2 max-sm:col-span-2',
}

export function PatternCycler({ label, patterns, autoCycle, showGridOption, note }: PatternCyclerProps) {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const [isCycling, setIsCycling] = useState(false)
  const [seconds, setSeconds] = useState(autoCycle?.defaultSeconds ?? 2)
  const [showGrid, setShowGrid] = useState(false)
  const current = patterns[index]
  const sidebar = Boolean(useStageHeading()?.sidebar)

  const step = useCallback(
    (direction: 1 | -1) => setIndex((value) => (value + direction + patterns.length) % patterns.length),
    [patterns.length],
  )

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target)) return
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault()
        step(1)
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault()
        step(-1)
      } else if (event.key === ' ' && autoCycle) {
        event.preventDefault()
        setIsCycling((value) => !value)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [step, autoCycle])

  useEffect(() => {
    if (!isCycling) return
    const id = window.setInterval(() => step(1), seconds * 1000)
    return () => window.clearInterval(id)
  }, [isCycling, seconds, step])

  return (
    <ToolStage
      label={`${tx(label)}: ${tx(current.label)}`}
      tone={current.tone ?? 'dark'}
      onStageClick={() => step(1)}
      doubleClickFullscreen
      test
      testOptions={
        sidebar ? (
          // Sidebar card: auto-cycle as a switch with its interval, then the inspection tip.
          <>
            {(autoCycle || showGridOption) && (
              <ControlRow>
                {autoCycle && <Toggle label={t('autoCycle', 'Auto-cycle')} checked={isCycling} onChange={setIsCycling} />}
                {autoCycle && (
                  <Slider
                    label={t('interval', 'Interval')}
                    value={seconds}
                    min={autoCycle.min}
                    max={autoCycle.max}
                    step={autoCycle.step ?? 1}
                    onChange={setSeconds}
                    format={(value) => `${value}s`}
                  />
                )}
                {showGridOption && <Toggle label={t('gridOverlay', 'Grid overlay')} checked={showGrid} onChange={setShowGrid} />}
              </ControlRow>
            )}
            <p className="px-1 text-[12.5px] leading-snug text-muted-foreground">
              {note ? tx(note) : t('patternCyclerHint', 'Click the screen or use the arrow keys to switch patterns.')}
            </p>
          </>
        ) : (
        // Advanced options: only in the fullscreen test (the bar keeps the patterns and Start test).
        <>
          {autoCycle && (
            <>
              <ActionButton onClick={() => setIsCycling((value) => !value)} aria-pressed={isCycling}>
                {isCycling ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                {isCycling ? t('stopAutoCycle', 'Stop auto-cycle') : t('autoCycle', 'Auto-cycle')}
              </ActionButton>
              <Slider
                label={t('interval', 'Interval')}
                value={seconds}
                min={autoCycle.min}
                max={autoCycle.max}
                step={autoCycle.step ?? 1}
                onChange={setSeconds}
                format={(value) => `${value}s`}
                className="max-w-72"
              />
            </>
          )}
          {showGridOption && <Toggle label={t('gridOverlay', 'Grid overlay')} checked={showGrid} onChange={setShowGrid} />}
          <p className="basis-full text-center text-xs text-muted-foreground">
            {note ? tx(note) : t('patternCyclerHint', 'Click the screen or use the arrow keys to switch patterns.')}
          </p>
        </>
        )
      }
      style={{ background: current.background, backgroundSize: current.backgroundSize }}
      controls={
        sidebar ? (
          // Sidebar card: every pattern as a tile with its swatch, in a grid.
          <ControlRow>
            <fieldset className={cn(PANEL_ROW, 'flex-col items-stretch justify-start gap-2')}>
              <legend className="float-left w-full">{tx('Patterns')}</legend>
              <div className="grid grid-cols-3 gap-1 max-sm:grid-cols-2">
                {patterns.map((pattern, patternIndex) => (
                  <button
                    key={pattern.id}
                    type="button"
                    aria-pressed={patternIndex === index}
                    onClick={() => setIndex(patternIndex)}
                    className={cn(
                      // A long last name (a ramp, say) fills the rest of its row instead of being cut off.
                      patternIndex === patterns.length - 1 && tx(pattern.label).length > 10 && LAST_TILE_SPAN[patterns.length % 6],
                      'inline-flex h-7 min-w-0 items-center gap-2 rounded-lg px-2.5 text-[13px] max-sm:gap-1.5 max-sm:px-1.5 ring-1 ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-1',
                      patternIndex === index ? 'bg-background font-semibold shadow-sm ring-foreground/25' : 'ring-foreground/10 text-foreground/75 hover:bg-foreground/[0.05] hover:text-foreground',
                    )}
                  >
                    {pattern.swatch && <span aria-hidden="true" className="size-3.5 shrink-0 rounded-full max-sm:size-3 ring-1 ring-black/20 dark:ring-white/25" style={{ background: pattern.swatch }} />}
                    <span className="truncate">{tx(pattern.label)}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          </ControlRow>
        ) : (
        <>
          <div className="-mx-1 flex min-w-0 flex-1 basis-[300px] items-center gap-2 overflow-x-auto px-1 py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:shrink-0" role="group" aria-label={tx('Patterns')}>
            <ActionButton onClick={() => step(-1)} aria-label={t('prevPattern', 'Previous pattern')} className="px-2.5">
              <ChevronLeft aria-hidden="true" />
            </ActionButton>
            {patterns.map((pattern, patternIndex) => (
              <button
                key={pattern.id}
                type="button"
                aria-pressed={patternIndex === index}
                onClick={() => setIndex(patternIndex)}
                className={cn(
                  'inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-sm transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2',
                  patternIndex === index && 'border-foreground bg-accent font-medium',
                )}
              >
                {pattern.swatch && (
                  <span
                    aria-hidden="true"
                    className="size-3.5 rounded-full ring-1 ring-black/15"
                    style={{ background: pattern.swatch }}
                  />
                )}
                {tx(pattern.label)}
              </button>
            ))}
            <ActionButton onClick={() => step(1)} aria-label={t('nextPattern', 'Next pattern')} className="px-2.5">
              <ChevronRight aria-hidden="true" />
            </ActionButton>
          </div>
        </>
        )
      }
    >
      <StageArrows
        tone={current.tone ?? 'dark'}
        prev={{ label: `${t('prevPattern', 'Previous pattern')}: ${tx(patterns[(index - 1 + patterns.length) % patterns.length].label)}`, onSelect: () => step(-1) }}
        next={{ label: `${t('nextPattern', 'Next pattern')}: ${tx(patterns[(index + 1) % patterns.length].label)}`, onSelect: () => step(1) }}
      />
      {showGrid && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: GRID_OVERLAY }} />
      )}
      <span className="sr-only" aria-live="polite">
        {tx(current.label)}
      </span>
    </ToolStage>
  )
}
