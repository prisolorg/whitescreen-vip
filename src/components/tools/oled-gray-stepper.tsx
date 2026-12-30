'use client'

import { tx } from '@/lib/tx'
import { useCallback, useEffect, useId, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ToolStage } from '@/components/tool-kit/tool-stage'
import { StageArrows } from '@/components/screen-stage/stage-parts'
import { ControlRow, PANEL_ROW, Slider, Toggle } from '@/components/tool-kit/controls'
import { isTypingTarget } from '@/components/tool-kit/use-fullscreen'

const STEP = 5
const QUICK = [0, 5, 10, 20, 50, 100] as const
const RAMP = 'ramp' as const

const grayLevel = (percent: number) => {
  const hex = Math.round((percent / 100) * 255).toString(16).padStart(2, '0')
  return `#${hex}${hex}${hex}`
}

/** 0–100% in 5% steps, labelled, side by side. */
const RAMP_BACKGROUND = `linear-gradient(90deg, ${Array.from({ length: 21 }, (_, index) => `${grayLevel(index * STEP)} ${(index / 21) * 100}% ${((index + 1) / 21) * 100}%`).join(', ')})`

const clamp = (value: number) => Math.min(100, Math.max(0, value))

/** OLED grey test: one grey level at a time, 0–100% in 5% steps, plus a 21-step ramp. */
export function OledGrayStepper() {
  const [level, setLevel] = useState<number | typeof RAMP>(5)
  const [isAuto, setIsAuto] = useState(false)
  const [seconds, setSeconds] = useState(3)
  const sliderId = useId()
  const isRamp = level === RAMP
  const value = isRamp ? 0 : level
  const tone = !isRamp && value >= 55 ? 'light' : 'dark'
  const name = isRamp ? tx('Ramp 0–100%') : `${value}%`

  const step = useCallback((direction: 1 | -1) => setLevel((current) => clamp((current === RAMP ? 0 : current) + direction * STEP)), [])

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target)) return
      if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
        event.preventDefault()
        step(1)
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
        event.preventDefault()
        step(-1)
      } else if (event.key === ' ') {
        event.preventDefault()
        setIsAuto((value) => !value)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [step])

  // Auto mode: up 5% every interval, from 100% back to 0%.
  useEffect(() => {
    if (!isAuto) return
    const id = window.setInterval(() => setLevel((current) => (current === RAMP || current >= 100 ? 0 : current + STEP)), seconds * 1000)
    return () => window.clearInterval(id)
  }, [isAuto, seconds])

  const chip = (active: boolean) =>
    cn(
      'inline-flex h-7 min-w-0 items-center justify-center gap-1.5 rounded-lg px-2 text-[13px] tabular-nums ring-1 ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-1',
      active ? 'bg-background font-semibold shadow-sm ring-foreground/25' : 'ring-foreground/10 text-foreground/75 hover:bg-foreground/[0.05] hover:text-foreground',
    )
  const roundButton =
    'inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-background ring-1 ring-inset ring-foreground/15 shadow-sm transition-colors hover:bg-foreground/[0.05] focus-visible:outline-2 focus-visible:outline-offset-1 disabled:opacity-40'

  return (
    <ToolStage
      label={`${tx('OLED grey uniformity test')}: ${name}`}
      tone={tone}
      onStageClick={() => setLevel((current) => (current === RAMP || current >= 100 ? 0 : current + STEP))}
      doubleClickFullscreen
      test
      style={{ background: isRamp ? RAMP_BACKGROUND : grayLevel(value) }}
      testOptions={
        <>
          <ControlRow>
            <Toggle label={tx('Auto mode')} checked={isAuto} onChange={setIsAuto} />
            <Slider label={tx('Interval')} value={seconds} min={1} max={10} onChange={setSeconds} format={(value) => `${value}s`} />
          </ControlRow>
          <p className="px-1 text-[12.5px] leading-snug text-muted-foreground">
            {tx('Use a dark room. Step through each level and look for blotches, bands, lines or uneven corners. Arrow keys change the level by 5%; Space starts or stops auto mode.')}
          </p>
        </>
      }
      controls={
        <ControlRow>
          <div className={cn(PANEL_ROW, 'flex-col items-stretch gap-2.5')} role="group" aria-label={tx('Grey level')}>
            <div className="flex items-center justify-between gap-2">
              <button type="button" className={roundButton} onClick={() => step(-1)} disabled={!isRamp && value <= 0} aria-label={tx('Darker by 5%')}>
                <Minus aria-hidden="true" className="size-4" />
              </button>
              <output htmlFor={sliderId} aria-live="polite" className="text-3xl font-extrabold tabular-nums tracking-tight">
                {isRamp ? tx('Ramp') : `${value}%`}
              </output>
              <button type="button" className={roundButton} onClick={() => step(1)} disabled={!isRamp && value >= 100} aria-label={tx('Lighter by 5%')}>
                <Plus aria-hidden="true" className="size-4" />
              </button>
            </div>
            <label htmlFor={sliderId} className="sr-only">{tx('Grey level')}</label>
            <input
              id={sliderId}
              type="range"
              min={0}
              max={100}
              step={STEP}
              value={value}
              onChange={(event) => setLevel(Number(event.target.value))}
              className="studio-range w-full text-foreground"
              style={{ ['--fill' as string]: `${value}%` }}
            />
            <div className="grid grid-cols-7 gap-1 max-sm:grid-cols-4">
              {QUICK.map((percent) => (
                <button key={percent} type="button" aria-pressed={level === percent} onClick={() => setLevel(percent)} className={chip(level === percent)}>
                  {percent}%
                </button>
              ))}
              <button type="button" aria-pressed={isRamp} onClick={() => setLevel(RAMP)} className={chip(isRamp)}>
                {tx('Ramp')}
              </button>
            </div>
          </div>
        </ControlRow>
      }
    >
      {isRamp && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-3 flex">
          {Array.from({ length: 21 }, (_, index) => (
            <span key={index} className={cn('flex-1 text-center text-[10px] tabular-nums sm:text-xs', index * STEP >= 55 ? 'text-black/70' : 'text-white/70')}>
              {index * STEP}
            </span>
          ))}
        </div>
      )}
      {!isRamp && (
        <span aria-hidden="true" className={cn('pointer-events-none absolute left-3 top-3 z-10 rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums', tone === 'light' ? 'bg-black/10 text-black/75' : 'bg-white/10 text-white/75')}>
          {value}%
        </span>
      )}
      <StageArrows
        tone={tone}
        hidden={isRamp}
        prev={{ label: tx('Darker by 5%'), onSelect: () => step(-1) }}
        next={{ label: tx('Lighter by 5%'), onSelect: () => step(1) }}
      />
      <span className="sr-only" aria-live="polite">{name}</span>
    </ToolStage>
  )
}
