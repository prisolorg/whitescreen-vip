'use client'

import { tx } from '@/lib/tx'
import { useEffect, useMemo, useRef, useState } from 'react'
import { PartyPopper } from 'lucide-react'
import { ToolStage } from '@/components/tool-kit/tool-stage'
import { CompactSelect, MoreMenu } from '@/components/tool-kit/compact'
import { ControlRow, ActionButton, Segmented, Toggle } from '@/components/tool-kit/controls'
import { playTone, unlockAudio } from '@/components/tool-kit/audio'
import { useStageHeading } from '@/components/screen-stage/stage-parts'
import { cn } from '@/lib/utils'

/* ---------------- New Year Countdown ----------------
 * Counts to midnight on 1 January in the visitor's time zone, or in a chosen city. The last 10 seconds fill the
 * screen, then "Happy New Year" with fireworks for two minutes, after which it counts to the following year.
 * "Preview the ending" jumps to 10 seconds before midnight so people can test it before the party.
 */

type Look = 'night' | 'gold' | 'black' | 'white'

const LOOKS: Record<Look, { stage: string; digits: string; label: string; tone: 'dark' | 'light' }> = {
  night: {
    stage: 'bg-[radial-gradient(ellipse_at_top,#1e2a5a_0%,#0a0f24_55%,#03040a_100%)] text-white',
    digits: 'text-white',
    label: 'text-white/55',
    tone: 'dark',
  },
  gold: {
    stage: 'bg-[radial-gradient(ellipse_at_center,#2a2110_0%,#0d0a05_70%)] text-amber-100',
    digits: 'bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 bg-clip-text text-transparent',
    label: 'text-amber-200/60',
    tone: 'dark',
  },
  black: { stage: 'bg-black text-white', digits: 'text-white', label: 'text-white/50', tone: 'dark' },
  white: { stage: 'bg-white text-neutral-900', digits: 'text-neutral-900', label: 'text-neutral-500', tone: 'light' },
}

const ZONES: { value: string; label: string }[] = [
  { value: 'local', label: 'My time zone' },
  { value: 'Pacific/Auckland', label: 'Auckland' },
  { value: 'Australia/Sydney', label: 'Sydney' },
  { value: 'Asia/Tokyo', label: 'Tokyo' },
  { value: 'Asia/Shanghai', label: 'Beijing' },
  { value: 'Asia/Kolkata', label: 'India' },
  { value: 'Asia/Dubai', label: 'Dubai' },
  { value: 'Europe/Berlin', label: 'Berlin, Paris' },
  { value: 'Europe/London', label: 'London' },
  { value: 'America/Sao_Paulo', label: 'São Paulo' },
  { value: 'America/New_York', label: 'New York' },
  { value: 'America/Chicago', label: 'Chicago' },
  { value: 'America/Los_Angeles', label: 'Los Angeles' },
]

/** How far a time zone's wall clock is ahead of UTC at a given instant, in ms. */
function zoneOffset(instant: number, zone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date(instant))
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value)
  return Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second')) - Math.floor(instant / 1000) * 1000
}

/** The year on the wall clock in that zone right now. */
function zoneYear(instant: number, zone: string) {
  if (zone === 'local') return new Date(instant).getFullYear()
  return new Date(instant + zoneOffset(instant, zone)).getUTCFullYear()
}

/** The instant the wall clock in that zone reaches 00:00 on 1 January of `year`. */
function newYearInstant(year: number, zone: string) {
  if (zone === 'local') return new Date(year, 0, 1).getTime()
  let guess = Date.UTC(year, 0, 1)
  for (let i = 0; i < 2; i++) guess = Date.UTC(year, 0, 1) - zoneOffset(guess, zone)
  return guess
}

const CELEBRATE_MS = 2 * 60 * 1000

/** The year being counted to, its midnight, and whether we're inside the celebration just after it. */
function countdownState(now: number, zone: string) {
  const year = zoneYear(now, zone)
  const justStarted = newYearInstant(year, zone)
  if (now - justStarted < CELEBRATE_MS) return { year, target: justStarted, celebrating: true }
  return { year: year + 1, target: newYearInstant(year + 1, zone), celebrating: false }
}

function split(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000))
  return { days: Math.floor(total / 86400), hours: Math.floor((total % 86400) / 3600), minutes: Math.floor((total % 3600) / 60), seconds: total % 60, total }
}

const pad = (n: number) => String(n).padStart(2, '0')

function newYearChime() {
  ;[523, 659, 784, 1047].forEach((freq, i) => playTone(freq, 420, 0.16, i * 140))
  playTone(1319, 900, 0.12, 640)
}

/* Fireworks: bursts of particles on a canvas behind the greeting. */
function Fireworks({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!active || !canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = canvas.getContext('2d')
    if (!context) return
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; hue: number }
    let sparks: Spark[] = []
    let frame = 0
    let last = performance.now()
    let nextBurst = 0
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * ratio
      canvas.height = canvas.clientHeight * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    const burst = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const x = w * (0.15 + Math.random() * 0.7)
      const y = h * (0.15 + Math.random() * 0.45)
      const hue = Math.floor(Math.random() * 360)
      const count = 70 + Math.floor(Math.random() * 40)
      const speed = Math.max(w, h) * 0.0006
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count
        const power = speed * (0.6 + Math.random() * 0.6)
        sparks.push({ x, y, vx: Math.cos(angle) * power, vy: Math.sin(angle) * power, life: 1, hue: hue + Math.random() * 30 })
      }
    }
    const loop = (time: number) => {
      const dt = Math.min(time - last, 50)
      last = time
      if (time > nextBurst) {
        burst()
        nextBurst = time + 350 + Math.random() * 550
      }
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
      context.globalCompositeOperation = 'lighter'
      sparks = sparks.filter((spark) => spark.life > 0)
      for (const spark of sparks) {
        spark.vy += 0.00012 * dt * Math.max(canvas.clientHeight, 400) * 0.002
        spark.x += spark.vx * dt
        spark.y += spark.vy * dt
        spark.life -= dt / 1400
        context.fillStyle = `hsla(${spark.hue}, 100%, 65%, ${Math.max(spark.life, 0)})`
        context.beginPath()
        context.arc(spark.x, spark.y, 3, 0, Math.PI * 2)
        context.fill()
      }
      context.globalCompositeOperation = 'source-over'
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
    }
  }, [active])
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}

export function NewYearCountdown() {
  const sidebar = Boolean(useStageHeading()?.sidebar)
  const [look, setLook] = useState<Look>('night')
  const [zone, setZone] = useState('local')
  const [showSeconds, setShowSeconds] = useState(true)
  const [sound, setSound] = useState(false)
  // Preview: the clock runs this many ms ahead, so midnight is 10 seconds away.
  const [offset, setOffset] = useState(0)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    let timer = 0
    const tick = () => {
      setNow(Date.now())
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [])

  const clock = now + offset
  const { year, target, celebrating } = useMemo(() => countdownState(clock, zone), [clock, zone])
  const left = split(target - clock)
  const finale = !celebrating && left.total <= 10 && left.total > 0

  // Sounds: a short tick for each of the last 10 seconds, a chime at midnight.
  const lastSecond = useRef<number | null>(null)
  useEffect(() => {
    if (!sound) return
    const marker = celebrating ? -1 : left.total
    if (lastSecond.current === marker) return
    const previous = lastSecond.current
    lastSecond.current = marker
    if (previous === null) return
    if (marker === -1 && previous !== -1) newYearChime()
    else if (finale) playTone(left.total <= 3 ? 1046 : 784, 120, 0.12)
  }, [sound, celebrating, finale, left.total])

  // A preview ends 20 seconds into the celebration and goes back to the real time.
  useEffect(() => {
    if (offset && celebrating && clock - target > 20_000) setOffset(0)
  }, [offset, celebrating, clock, target])

  const preview = () => {
    if (sound) unlockAudio()
    const real = Date.now()
    const upcoming = countdownState(real, zone)
    const goal = upcoming.celebrating ? newYearInstant(upcoming.year + 1, zone) : upcoming.target
    setOffset(goal - real - 10_500)
  }

  const toggleSound = (on: boolean) => {
    if (on) unlockAudio()
    setSound(on)
  }

  const style = LOOKS[look]
  const zoneLabel = ZONES.find((item) => item.value === zone)?.label ?? ''
  const units = [
    ...(left.days > 0 ? [{ value: String(left.days), label: left.days === 1 ? tx('Day') : tx('Days') }] : []),
    { value: pad(left.hours), label: tx('Hours') },
    { value: pad(left.minutes), label: tx('Minutes') },
    ...(showSeconds || left.total < 60 ? [{ value: pad(left.seconds), label: tx('Seconds') }] : []),
  ]

  const settings = (
    <>
      <Segmented
        label="Style"
        value={look}
        onChange={setLook}
        options={[
          { value: 'night', label: 'Night sky' },
          { value: 'gold', label: 'Gold' },
          { value: 'black', label: 'Black' },
          { value: 'white', label: 'White' },
        ]}
      />
      <CompactSelect label="Count to midnight in" value={zone} onChange={setZone} options={ZONES} />
      <Toggle label="Show seconds" checked={showSeconds} onChange={setShowSeconds} />
      <Toggle label="Sound" checked={sound} onChange={toggleSound} />
    </>
  )

  return (
    <ToolStage
      label="New Year Countdown"
      tone={style.tone}
      className={style.stage}
      controls={
        sidebar ? (
          <>
            <ControlRow>{settings}</ControlRow>
            <ControlRow>
              <ActionButton onClick={preview} disabled={offset !== 0}>
                <PartyPopper aria-hidden="true" />
                {tx('Preview the ending')}
              </ActionButton>
            </ControlRow>
          </>
        ) : (
          <>
            <CompactSelect label="Count to midnight in" value={zone} onChange={setZone} options={ZONES} />
            <ActionButton onClick={preview} disabled={offset !== 0}>
              <PartyPopper aria-hidden="true" />
              {tx('Preview the ending')}
            </ActionButton>
            <MoreMenu>
              <Segmented
                label="Style"
                value={look}
                onChange={setLook}
                options={[
                  { value: 'night', label: 'Night sky' },
                  { value: 'gold', label: 'Gold' },
                  { value: 'black', label: 'Black' },
                  { value: 'white', label: 'White' },
                ]}
              />
              <Toggle label="Show seconds" checked={showSeconds} onChange={setShowSeconds} />
              <Toggle label="Sound" checked={sound} onChange={toggleSound} />
            </MoreMenu>
          </>
        )
      }
    >
      <div className="@container relative flex size-full flex-col items-center justify-center overflow-hidden p-4 text-center select-none sm:p-6">
        <Fireworks active={celebrating} />
        {celebrating ? (
          <div className="relative" role="status">
            <p className={cn('text-[6cqw] font-semibold uppercase tracking-[0.3em] @lg:text-[3cqw]', style.label)}>{tx('Happy New Year')}</p>
            <p className={cn('font-black leading-none tracking-tight text-[26cqw] @lg:text-[18cqw]', style.digits)}>{year}</p>
          </div>
        ) : finale ? (
          <div className="relative" aria-live="assertive">
            <p key={left.total} className={cn('animate-[nyc-pop_1s_ease-out] font-black leading-none tabular-nums text-[55cqh]', style.digits)}>
              {left.total}
            </p>
          </div>
        ) : (
          <div className="relative flex flex-col items-center gap-[2cqh]">
            <p className={cn('text-[4.5cqw] font-semibold uppercase tracking-[0.28em] @lg:text-[1.8cqw]', style.label)}>
              {tx('Countdown to {year}').replace('{year}', String(year))}
            </p>
            <div className="flex items-start justify-center gap-[3cqw] tabular-nums">
              {units.map((unit, index) => (
                <div key={unit.label} className="flex items-start gap-[3cqw]">
                  {index > 0 && <span className={cn('font-bold leading-none opacity-40 text-[11cqw] @lg:text-[8cqw]', style.digits)}>:</span>}
                  <div className="flex flex-col items-center">
                    <span className={cn('font-bold leading-none tracking-tight text-[13cqw] @lg:text-[9.5cqw]', style.digits)}>{unit.value}</span>
                    <span className={cn('mt-[1.2cqh] text-[3cqw] font-medium uppercase tracking-[0.2em] @lg:text-[1.3cqw]', style.label)}>{unit.label}</span>
                  </div>
                </div>
              ))}
            </div>
            {zone !== 'local' && (
              <p className={cn('text-[3.2cqw] @lg:text-[1.4cqw]', style.label)}>{tx('Midnight in {city}').replace('{city}', tx(zoneLabel))}</p>
            )}
            {offset !== 0 && <p className={cn('text-[3.2cqw] @lg:text-[1.4cqw]', style.label)}>{tx('Preview')}</p>}
          </div>
        )}
        <style>{'@keyframes nyc-pop{0%{transform:scale(1.35);opacity:.2}35%{opacity:1}100%{transform:scale(1)}}'}</style>
      </div>
    </ToolStage>
  )
}
