'use client'

import { tx } from '@/lib/tx'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Download, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { ToolStage } from '@/components/tool-kit/tool-stage'
import { useStageHeading } from '@/components/screen-stage/stage-parts'
import { CompactSelect, MoreMenu } from '@/components/tool-kit/compact'
import { ActionButton, ColorInput, ControlRow, Segmented, Slider, TextInput, Toggle } from '@/components/tool-kit/controls'
import { useAnimationFrame, useCanvasSize, usePrefersReducedMotion } from '@/components/tool-kit/hooks'
import { isTypingTarget } from '@/components/tool-kit/use-fullscreen'
import { downloadCanvas } from '@/components/tool-kit/download'
import { drawBlackSpot } from '@/lib/black-spot'
import { drawGlassBreak, type GlassLook } from '@/lib/glass-break'
import { kelvinToRgb } from '@/lib/color-temperature'

function SoundButton({ isPlaying, onToggle, label = 'Sound' }: { isPlaying: boolean; onToggle: () => void; label?: string }) {
  return (
    <ActionButton onClick={onToggle} aria-pressed={isPlaying}>
      {isPlaying ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
      {(isPlaying ? tx("{label} on") : tx("{label} off")).replace("{label}", tx(label))}
    </ActionButton>
  )
}

/* ---------------- No signal ---------------- */

const SMPTE_TOP = ['#C0C0C0', '#C0C000', '#00C0C0', '#00C000', '#C000C0', '#C00000', '#0000C0']
const SMPTE_MID = ['#0000C0', '#131313', '#C000C0', '#131313', '#00C0C0', '#131313', '#C0C0C0']

export function NoSignalScreen() {
  const sidebar = Boolean(useStageHeading()?.sidebar)
  const [style, setStyle] = useState<'bars' | 'bounce' | 'blue'>('bars')
  const [message, setMessage] = useState(() => tx('NO SIGNAL'))
  const [input, setInput] = useState('HDMI 1')
  const [isToneOn, setIsToneOn] = useState(false)
  const toneRef = useRef<{ context: AudioContext; oscillator: OscillatorNode } | null>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const position = useRef({ x: 40, y: 40, dx: 1.2, dy: 0.9 })
  const reducedMotion = usePrefersReducedMotion()

  const toggleTone = () => {
    if (toneRef.current) {
      toneRef.current.oscillator.stop()
      void toneRef.current.context.close()
      toneRef.current = null
      setIsToneOn(false)
      return
    }
    const context = new AudioContext()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.frequency.value = 1000
    gain.gain.value = 0.04
    oscillator.connect(gain).connect(context.destination)
    oscillator.start()
    toneRef.current = { context, oscillator }
    setIsToneOn(true)
  }

  useEffect(() => () => {
    toneRef.current?.oscillator.stop()
    void toneRef.current?.context.close()
  }, [])

  useAnimationFrame((delta) => {
    const badge = badgeRef.current
    const parent = badge?.parentElement
    if (!badge || !parent) return
    const p = position.current
    const maxX = parent.clientWidth - badge.offsetWidth
    const maxY = parent.clientHeight - badge.offsetHeight
    p.x += p.dx * delta * 0.06
    p.y += p.dy * delta * 0.06
    if (p.x <= 0 || p.x >= maxX) p.dx *= -1
    if (p.y <= 0 || p.y >= maxY) p.dy *= -1
    p.x = Math.max(0, Math.min(maxX, p.x))
    p.y = Math.max(0, Math.min(maxY, p.y))
    badge.style.transform = `translate(${p.x}px, ${p.y}px)`
  }, style === 'bounce' && !reducedMotion)

  return (
    <ToolStage
      label="No signal screen"
      style={{ background: style === 'blue' ? '#0A2FB8' : '#000' }}
      controls={
        sidebar ? (
          <>
            <ControlRow>
              <Segmented
                label="Style"
                value={style}
                onChange={setStyle}
                options={[
                  { value: 'bars', label: 'Color bars' },
                  { value: 'bounce', label: 'Bouncing' },
                  { value: 'blue', label: 'Blue input' },
                ]}
              />
              <TextInput label="Message" value={message} placeholder="NO SIGNAL" onChange={setMessage} maxLength={24} />
              <TextInput label="Input name" value={input} placeholder="HDMI 1" onChange={setInput} maxLength={16} />
            </ControlRow>
            <ControlRow>
              <Toggle label="1 kHz tone" checked={isToneOn} onChange={toggleTone} />
            </ControlRow>
          </>
        ) : (
        <>
          <ControlRow>
            <Segmented
              label="Style"
              value={style}
              onChange={setStyle}
              options={[
                { value: 'bars', label: 'Color bars' },
                { value: 'bounce', label: 'Bouncing' },
                { value: 'blue', label: 'Blue input' },
              ]}
            />
            <SoundButton isPlaying={isToneOn} onToggle={toggleTone} label="1 kHz tone" />
            <MoreMenu>
              <TextInput label="Message" value={message} onChange={setMessage} maxLength={24} />
              <TextInput label="Input name" value={input} onChange={setInput} maxLength={16} />
            </MoreMenu>
          </ControlRow>
        </>
        )
      }
    >
      {style === 'bars' && (
        <div aria-hidden="true" className="absolute inset-0 flex flex-col">
          <div className="flex flex-[67]">
            {SMPTE_TOP.map((color, index) => (
              <div key={index} className="flex-1" style={{ background: color }} />
            ))}
          </div>
          <div className="flex flex-[8]">
            {SMPTE_MID.map((color, index) => (
              <div key={index} className="flex-1" style={{ background: color }} />
            ))}
          </div>
          <div className="flex flex-[25]">
            <div className="flex-[5]" style={{ background: '#00214C' }} />
            <div className="flex-[5]" style={{ background: '#FFFFFF' }} />
            <div className="flex-[5]" style={{ background: '#32006A' }} />
            <div className="flex-[13]" style={{ background: '#131313' }} />
          </div>
        </div>
      )}
      <div
        ref={badgeRef}
        className={
          style === 'bounce'
            ? 'absolute left-0 top-0 rounded-md border border-white/40 bg-black px-5 py-3 text-center'
            : 'absolute inset-0 flex items-center justify-center'
        }
      >
        <div
          className={
            style === 'bars'
              ? 'rounded bg-black/80 px-6 py-3 text-center'
              : 'text-center'
          }
        >
          <p className="font-mono text-2xl font-bold tracking-[0.2em] text-white sm:text-4xl">{message}</p>
          <p className="mt-1 font-mono text-sm tracking-widest text-white/70">{input}</p>
        </div>
      </div>
    </ToolStage>
  )
}

/* ---------------- Broken screen ---------------- */

type Pt = { x: number; y: number }
type Impact = { x: number; y: number; seed: number; size: number }
type CrackStyle = 'realistic' | 'hole' | 'drop' | 'tempered' | 'spot' | 'hairline'
type BrokenBackground = 'wallpaper' | 'lock' | 'black' | 'white'
type Random = () => number

function seededRandom(seed: number): Random {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

/** Splits every segment into a few slightly offset pieces, so cracks look like fractured glass, not ruled lines. */
function jagged(points: Pt[], random: Random, roughness = 0.07): Pt[] {
  const out: Pt[] = [points[0]]
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]
    const b = points[i]
    const length = Math.hypot(b.x - a.x, b.y - a.y)
    const pieces = length > 40 ? 3 + Math.floor(random() * 2) : 2
    const nx = -(b.y - a.y) / (length || 1)
    const ny = (b.x - a.x) / (length || 1)
    for (let p = 1; p < pieces; p++) {
      const t = p / pieces
      const offset = (random() - 0.5) * 2 * length * roughness
      out.push({ x: a.x + (b.x - a.x) * t + nx * offset, y: a.y + (b.y - a.y) * t + ny * offset })
    }
    out.push(b)
  }
  return out
}

/**
 * Strokes one crack: a soft halo, a dark refraction edge and a bright core that thins along the
 * crack, with the odd glint where a fracture catches the light. On a white screen the cracks are dark.
 */
function strokeCrack(ctx: CanvasRenderingContext2D, points: Pt[], weight: number, random: Random, onLight: boolean) {
  if (points.length < 2) return
  const core = onLight ? '20,20,24' : '255,255,255'
  const edge = onLight ? '255,255,255' : '0,0,0'
  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const path = new Path2D()
  path.moveTo(points[0].x, points[0].y)
  for (const p of points.slice(1)) path.lineTo(p.x, p.y)
  ctx.strokeStyle = `rgba(${core},0.05)`
  ctx.lineWidth = weight * 4.5
  ctx.stroke(path)
  ctx.translate(0.7, 0.7)
  ctx.strokeStyle = `rgba(${edge},0.45)`
  ctx.lineWidth = weight * 1.6
  ctx.stroke(path)
  ctx.translate(-0.7, -0.7)
  const segments = points.length - 1
  for (let i = 0; i < segments; i++) {
    const taper = 1 - (i / segments) * 0.55
    const glint = random() < 0.12
    ctx.strokeStyle = `rgba(${core},${glint ? 0.98 : 0.55 + random() * 0.35})`
    ctx.lineWidth = Math.max(0.45, weight * taper * (glint ? 1.7 : 1))
    ctx.beginPath()
    ctx.moveTo(points[i].x, points[i].y)
    ctx.lineTo(points[i + 1].x, points[i + 1].y)
    ctx.stroke()
  }
  ctx.restore()
}

/** A long hairline crack running in from an edge, wandering and splitting as it goes. */
function drawHairline(ctx: CanvasRenderingContext2D, random: Random, width: number, height: number, onLight: boolean) {
  const edge = Math.floor(random() * 4)
  let x = edge === 0 ? random() * width : edge === 1 ? width : edge === 2 ? random() * width : 0
  let y = edge === 0 ? 0 : edge === 1 ? random() * height : edge === 2 ? height : random() * height
  let angle = Math.atan2(height / 2 - y, width / 2 - x) + (random() - 0.5) * 1.2
  const step = Math.min(width, height) / 18
  const points: Pt[] = [{ x, y }]
  for (let i = 0; i < 26; i++) {
    angle += (random() - 0.5) * 0.5
    x += Math.cos(angle) * step * (0.6 + random() * 0.8)
    y += Math.sin(angle) * step * (0.6 + random() * 0.8)
    points.push({ x, y })
    if (x < -20 || y < -20 || x > width + 20 || y > height + 20) break
    if (i > 2 && random() < 0.16) {
      let bx = x
      let by = y
      let bangle = angle + (random() < 0.5 ? -1 : 1) * (0.5 + random() * 0.6)
      const branch: Pt[] = [{ x: bx, y: by }]
      for (let s = 0; s < 3 + Math.floor(random() * 5); s++) {
        bangle += (random() - 0.5) * 0.5
        bx += Math.cos(bangle) * step * 0.7
        by += Math.sin(bangle) * step * 0.7
        branch.push({ x: bx, y: by })
      }
      strokeCrack(ctx, jagged(branch, random), 0.7, random, onLight)
    }
  }
  strokeCrack(ctx, jagged(points, random, 0.05), 1, random, onLight)
}

function drawBrokenBackground(ctx: CanvasRenderingContext2D, background: BrokenBackground, width: number, height: number) {
  if (background === 'black' || background === 'white') {
    ctx.fillStyle = background === 'black' ? '#030303' : '#ffffff'
    ctx.fillRect(0, 0, width, height)
    return
  }
  if (background === 'lock') {
    // Same as a 160° CSS gradient: mostly top to bottom, leaning right.
    const dx = Math.sin((160 * Math.PI) / 180)
    const dy = -Math.cos((160 * Math.PI) / 180)
    const half = (Math.abs(width * dx) + Math.abs(height * dy)) / 2
    const gradient = ctx.createLinearGradient(width / 2 - dx * half, height / 2 - dy * half, width / 2 + dx * half, height / 2 + dy * half)
    gradient.addColorStop(0, '#1e3a8a')
    gradient.addColorStop(0.45, '#7c3aed')
    gradient.addColorStop(0.75, '#db2777')
    gradient.addColorStop(1, '#f59e0b')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)
    return
  }
  ctx.fillStyle = '#0f172a'
  ctx.fillRect(0, 0, width, height)
  const size = Math.max(width, height)
  for (const [x, y, color, radius] of [
    [0.2, 0.15, '96,165,250', 0.42],
    [0.85, 0.8, '168,85,247', 0.45],
    [0.6, 0.4, '244,114,182', 0.3],
  ] as const) {
    const glow = ctx.createRadialGradient(x * width, y * height, 0, x * width, y * height, radius * size)
    glow.addColorStop(0, `rgba(${color},0.95)`)
    glow.addColorStop(0.55, `rgba(${color},0.35)`)
    glow.addColorStop(1, `rgba(${color},0)`)
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, width, height)
  }
}

/** The whole broken screen for a style: deterministic for a seed, so redraws and downloads match. */
const glassLook = (background: BrokenBackground) => ({ dark: background === 'white', shadow: background === 'wallpaper' || background === 'lock' })

/** The breaks added by clicking the screen. */
function drawExtraImpacts(ctx: CanvasRenderingContext2D, impacts: Impact[], width: number, height: number, style: CrackStyle, background: BrokenBackground, gone?: Path2D) {
  ctx.save()
  if (gone) {
    // There is no glass left to crack where a piece is missing.
    const rest = new Path2D()
    rest.rect(0, 0, width, height)
    rest.addPath(gone)
    ctx.clip(rest, 'evenodd')
  }
  for (const extra of impacts)
    if (style === 'spot') drawBlackSpot(ctx, extra, width, height, { full: false })
    else drawGlassBreak(ctx, extra, width, height, { ...glassLook(background), full: false })
  ctx.restore()
}

function drawBrokenScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  options: { style: CrackStyle; seed: number; background: BrokenBackground; impacts: Impact[]; withBackground: boolean },
): Path2D | undefined {
  const { style, seed, background, impacts, withBackground } = options
  const onLight = background === 'white'
  const random = seededRandom(seed)
  if (withBackground) drawBrokenBackground(ctx, background, width, height)
  if (withBackground && style === 'spot' && background === 'black') {
    // A spot cannot show on a dead-black screen, so this one is on and showing black, with the backlight leaking through.
    ctx.fillStyle = '#17191d'
    ctx.fillRect(0, 0, width, height)
  }
  const glass = (x: number, y: number, look: GlassLook) =>
    drawGlassBreak(ctx, { x, y, size: 1, seed: Math.floor(random() * 2_000_000) + 1 }, width, height, { ...glassLook(background), look })

  let gone: Path2D | undefined
  if (style === 'realistic') glass(0.4 + random() * 0.2, 0.42 + random() * 0.18, 'impact')
  if (style === 'hole') gone = glass(0.36 + random() * 0.28, 0.42 + random() * 0.16, 'hole')
  if (style === 'drop') glass(random() < 0.5 ? 0.94 + random() * 0.03 : 0.03 + random() * 0.03, random() < 0.65 ? 0.91 + random() * 0.05 : 0.05 + random() * 0.04, 'drop')
  if (style === 'tempered') glass(0.35 + random() * 0.3, 0.38 + random() * 0.24, 'tempered')
  if (style === 'spot') drawBlackSpot(ctx, { x: 0.24 + random() * 0.52, y: 0.28 + random() * 0.44, size: 1, seed: Math.floor(random() * 2_000_000) + 1 }, width, height)
  if (style === 'hairline') for (let i = 0; i < 3 + Math.floor(random() * 3); i++) drawHairline(ctx, random, width, height, onLight)
  drawExtraImpacts(ctx, impacts, width, height, style, background, gone)
  return gone
}

function LockScreenClock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[14%] text-center text-white drop-shadow">
      <p className="text-sm font-medium opacity-90 sm:text-base">
        {now ? now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) : ' '}
      </p>
      <p className="text-6xl font-semibold leading-none tracking-tight sm:text-8xl">
        {now ? now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M/i, '') : ' '}
      </p>
    </div>
  )
}

const CRACK_STYLES: { value: CrackStyle; label: string }[] = [
  { value: 'realistic', label: 'Realistic glass' },
  { value: 'hole', label: 'Missing piece' },
  { value: 'drop', label: 'Phone drop' },
  { value: 'tempered', label: 'Tempered glass' },
  { value: 'spot', label: 'Black spot' },
  { value: 'hairline', label: 'Hairline' },
]
const BROKEN_BACKGROUNDS: { value: BrokenBackground; label: string }[] = [
  { value: 'wallpaper', label: 'Wallpaper' },
  { value: 'lock', label: 'Lock screen' },
  { value: 'black', label: 'Screen off' },
  { value: 'white', label: 'White' },
]

export function BrokenScreen() {
  // Prank pages with the sidebar layout show every option as a row of the Settings card.
  const sidebar = Boolean(useStageHeading()?.sidebar)
  const [style, setStyle] = useState<CrackStyle>('realistic')
  const [background, setBackground] = useState<BrokenBackground>('black')
  const [seed, setSeed] = useState(48271)
  const [impacts, setImpacts] = useState<Impact[]>([])
  const [withSound, setWithSound] = useState(true)
  const { canvasRef, width, height, dpr } = useCanvasSize(2)
  const drawn = useRef<{ scene: string; impacts: Impact[]; gone?: Path2D }>({ scene: '', impacts: [] })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !width) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    // A click only adds a break: draw that one on top instead of redrawing the whole scene.
    const scene = [style, seed, background, width, height, dpr].join()
    const last = drawn.current
    const added = last.scene === scene && impacts.length > last.impacts.length && last.impacts.every((item, i) => item === impacts[i])
    let gone = last.gone
    if (added) drawExtraImpacts(ctx, impacts.slice(last.impacts.length), width, height, style, background, last.gone)
    else {
      ctx.clearRect(0, 0, width, height)
      gone = drawBrokenScene(ctx, width, height, { style, seed, background, impacts, withBackground: true })
    }
    drawn.current = { scene, impacts, gone }
  }, [style, seed, background, impacts, width, height, dpr, canvasRef])

  const addImpact = (event: React.MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return
    const rect = event.currentTarget.getBoundingClientRect()
    setImpacts((list) => [
      ...list.slice(-7),
      {
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
        seed: Math.floor(Math.random() * 2_000_000) + 1,
        size: 0.75 + Math.random() * 0.45,
      },
    ])
    if (withSound) playCrackSound()
  }

  const pickStyle = (value: CrackStyle) => {
    setStyle(value)
    setImpacts([])
    // A black spot needs a lit picture behind it.
    if (value === 'spot' && background === 'black') setBackground('wallpaper')
  }

  const newCrack = () => {
    setImpacts([])
    setSeed(Math.floor(Math.random() * 2_000_000) + 1)
  }

  /** A PNG at this device's full screen resolution, ready to set as a wallpaper or show on another screen. */
  const download = () => {
    const ratio = window.devicePixelRatio || 1
    const scale = Math.min(1, 4096 / Math.max(window.screen.width * ratio, window.screen.height * ratio))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(window.screen.width * ratio * scale)
    canvas.height = Math.round(window.screen.height * ratio * scale)
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    drawBrokenScene(ctx, canvas.width, canvas.height, { style, seed, background, impacts, withBackground: true })
    if (background === 'lock') {
      const now = new Date()
      ctx.fillStyle = '#fff'
      ctx.textAlign = 'center'
      ctx.font = `600 ${Math.round(canvas.height * 0.12)}px -apple-system, "Segoe UI", Roboto, sans-serif`
      ctx.fillText(now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M/i, ''), canvas.width / 2, canvas.height * 0.28)
      ctx.font = `500 ${Math.round(canvas.height * 0.025)}px -apple-system, "Segoe UI", Roboto, sans-serif`
      ctx.fillText(now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }), canvas.width / 2, canvas.height * 0.16)
    }
    downloadCanvas(canvas, `broken-screen-${style}-${canvas.width}x${canvas.height}.png`)
  }

  return (
    <ToolStage
      label="Broken screen effect"
      tone={background === 'white' ? 'light' : 'dark'}
      style={{ background: '#030303' }}
      onStageClick={addImpact}
      badge="Simulation"
      compact
      controls={
        sidebar ? (
          <>
            <ControlRow>
              <CompactSelect
              label="Crack style"
              value={style}
              onChange={pickStyle}
              options={CRACK_STYLES}
            />
              <Segmented label="Background" value={background} onChange={setBackground} options={BROKEN_BACKGROUNDS} />
              <Toggle label="Crack sound" checked={withSound} onChange={setWithSound} />
            </ControlRow>
            <ControlRow>
              <ActionButton onClick={newCrack}>
                <RotateCcw aria-hidden="true" />
                {tx('New crack')}
              </ActionButton>
              <ActionButton onClick={download}>
                <Download aria-hidden="true" />
                {tx('Download PNG')}
              </ActionButton>
            </ControlRow>
          </>
        ) : (
        <>
          <CompactSelect
            label="Crack style"
            value={style}
            onChange={pickStyle}
            options={CRACK_STYLES}
          />
          <ActionButton onClick={newCrack}>
            <RotateCcw aria-hidden="true" />
            {tx('New crack')}
          </ActionButton>
          <MoreMenu>
            <Segmented
              label="Background"
              value={background}
              onChange={setBackground}
              options={[
                { value: 'wallpaper', label: 'Wallpaper' },
                { value: 'lock', label: 'Lock screen' },
                { value: 'black', label: 'Screen off' },
                { value: 'white', label: 'White' },
              ]}
            />
            <Toggle label="Crack sound" checked={withSound} onChange={setWithSound} />
            <ActionButton onClick={download}>
              <Download aria-hidden="true" />
              {tx('Download PNG')}
            </ActionButton>
          </MoreMenu>
        </>
        )
      }
    >
      <div className="absolute inset-0 cursor-crosshair">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      </div>
      {background === 'lock' && <LockScreenClock />}
    </ToolStage>
  )
}

/** A sharp crack: a bright snap followed by a short tinkle of glass. */
function playCrackSound() {
  const Ctor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return
  const context = new Ctor()
  const length = Math.floor(context.sampleRate * 0.6)
  const buffer = context.createBuffer(1, length, context.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    const t = i / context.sampleRate
    const snap = t < 0.03 ? (Math.random() * 2 - 1) * (1 - t / 0.03) : 0
    const tinkle = Math.random() < 0.004 ? (Math.random() * 2 - 1) * 0.8 * Math.exp(-t * 6) : 0
    data[i] = snap + (Math.random() * 2 - 1) * 0.25 * Math.exp(-t * 14) + tinkle
  }
  const source = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const gain = context.createGain()
  filter.type = 'highpass'
  filter.frequency.value = 1800
  gain.gain.value = 0.35
  source.buffer = buffer
  source.connect(filter).connect(gain).connect(context.destination)
  source.start()
  source.onended = () => void context.close()
}

/* ---------------- Hacker typer ---------------- */

const HACKER_CODE = `struct group_info init_groups = { .usage = ATOMIC_INIT(2) };

static int __init kernel_probe(void)
{
    int retval;
    struct net_device *dev;
    printk(KERN_INFO "[kernel] initializing secure channel...\\n");

    for (i = 0; i < nblocks; i++) {
        buffer_head *b = (void *)__get_free_page(GFP_USER);
        if (!b)
            goto out_undo_partial_alloc;
        group_info->blocks[i] = b;
    }

    dev = alloc_netdev(sizeof(struct priv), "tun%d", tun_setup);
    retval = register_netdev(dev);
    if (retval < 0)
        goto err_free_dev;

    return 0;
}

void decrypt_payload(const uint8_t *in, uint8_t *out, size_t len) {
    uint32_t key[4] = { 0xDEADBEEF, 0x8BADF00D, 0xFEEDFACE, 0xC0FFEE00 };
    for (size_t n = 0; n < len; n += 8) {
        uint32_t v0 = in[n], v1 = in[n + 4], sum = 0xC6EF3720;
        for (int r = 0; r < 32; r++) {
            v1 -= ((v0 << 4) + key[2]) ^ (v0 + sum) ^ ((v0 >> 5) + key[3]);
            v0 -= ((v1 << 4) + key[0]) ^ (v1 + sum) ^ ((v1 >> 5) + key[1]);
            sum -= 0x9E3779B9;
        }
        out[n] = v0; out[n + 4] = v1;
    }
}

> scanning ports 1-65535 ............ [ OK ]
> bypassing firewall layer 3/7 ...... [ OK ]
> injecting handshake ................ [ OK ]
> mirroring mainframe ................ [ 42% ]

`

const TERMINAL_COLORS = ['#22c55e', '#f59e0b', '#22d3ee', '#ffffff']

export function HackerTyper() {
  const sidebar = Boolean(useStageHeading()?.sidebar)
  const [length, setLength] = useState(0)
  const [speed, setSpeed] = useState(4)
  const [color, setColor] = useState('#22c55e')
  const [popup, setPopup] = useState<'granted' | 'denied' | null>(null)
  const counts = useRef({ alt: 0, caps: 0 })
  const scrollRef = useRef<HTMLDivElement>(null)
  const stageActive = useRef(false)

  const typed = useMemo(() => {
    const full = Math.floor(length / HACKER_CODE.length)
    return HACKER_CODE.repeat(full) + HACKER_CODE.slice(0, length % HACKER_CODE.length)
  }, [length])

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      // Typing starts straight away: no click on the terminal needed, unless a text field or menu has the keyboard.
      if (isTypingTarget(target) && !target?.matches?.('input[type="range"], input[type="checkbox"]')) return
      if (!stageActive.current) {
        if (event.metaKey || event.ctrlKey || event.altKey || !/^[a-z0-9]$/i.test(event.key) || document.querySelector('[role="dialog"]')) return
        scrollRef.current?.focus({ preventScroll: true })
      }
      if (event.key === 'Escape') {
        setPopup(null)
        return
      }
      if (event.key === 'Alt') {
        counts.current.alt += 1
        counts.current.caps = 0
        if (counts.current.alt >= 3) {
          setPopup('granted')
          counts.current.alt = 0
        }
        event.preventDefault()
        return
      }
      if (event.key === 'CapsLock') {
        counts.current.caps += 1
        counts.current.alt = 0
        if (counts.current.caps >= 3) {
          setPopup('denied')
          counts.current.caps = 0
        }
        return
      }
      if (event.metaKey || event.ctrlKey) return
      counts.current = { alt: 0, caps: 0 }
      if (event.key.length === 1 || event.key === 'Enter' || event.key === 'Backspace' || (event.key === 'Tab' && !event.shiftKey)) {
        event.preventDefault()
        setPopup(null)
        setLength((value) => value + speed)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [speed])

  useEffect(() => {
    const element = scrollRef.current
    if (element) element.scrollTop = element.scrollHeight
  }, [typed])

  // Fullscreen starts from a button, which keeps the keyboard: hand it to the terminal.
  useEffect(() => {
    const takeKeys = () => {
      if (document.fullscreenElement) scrollRef.current?.focus({ preventScroll: true })
    }
    document.addEventListener('fullscreenchange', takeKeys)
    return () => document.removeEventListener('fullscreenchange', takeKeys)
  }, [])

  const clear = () => {
    setLength(0)
    setPopup(null)
    scrollRef.current?.focus({ preventScroll: true })
  }
  const hint = 'text-xs font-medium text-foreground/60 [@media(hover:none)]:hidden'

  return (
    <ToolStage
      label="Hacker typer terminal"
      style={{ background: '#030806' }}
      disableShortcut
      onStageClick={() => {
        stageActive.current = true
        setPopup(null)
        setLength((value) => value + speed * 3)
      }}
      controls={
        sidebar ? (
          <>
            <ControlRow>
              <Slider label="Characters per key" value={speed} min={1} max={12} onChange={setSpeed} />
              <ColorInput label="Text color" value={color} onChange={setColor} presets={TERMINAL_COLORS} />
            </ControlRow>
            <ControlRow>
              <ActionButton onClick={() => setPopup('granted')}>
                <span className={hint}>Alt ×3</span>
                {tx('Access granted')}
              </ActionButton>
              <ActionButton onClick={() => setPopup('denied')}>
                <span className={hint}>Caps Lock ×3</span>
                {tx('Access denied')}
              </ActionButton>
              <ActionButton onClick={clear}>
                <RotateCcw aria-hidden="true" />
                {tx('Clear')}
              </ActionButton>
            </ControlRow>
          </>
        ) : (
        <>
          <ControlRow>
            <ActionButton onClick={clear}>
              <RotateCcw aria-hidden="true" />
              {tx('Clear')}
            </ActionButton>
            <MoreMenu>
              <Slider label="Characters per key" value={speed} min={1} max={12} onChange={setSpeed} />
              <ColorInput label="Text color" value={color} onChange={setColor} />
              <p className="text-sm text-muted-foreground">
                {tx('Click the terminal, then type anything. Press Alt 3× for access granted, Caps Lock 3× for access denied. This only prints harmless text.')}
              </p>
            </MoreMenu>
          </ControlRow>
        </>
        )
      }
    >
      <div
        ref={scrollRef}
        tabIndex={0}
        onFocus={() => (stageActive.current = true)}
        onBlur={() => (stageActive.current = false)}
        aria-label={tx('Terminal. Type any key to print code.')}
        className="absolute inset-0 overflow-hidden p-4 font-mono text-xs leading-relaxed outline-none sm:text-sm"
        style={{ color }}
      >
        <pre className="whitespace-pre-wrap break-words">
          {typed || tx('Start typing...')}
          <span className="animate-pulse">▌</span>
        </pre>
      </div>
      {popup && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <div
            role="status"
            className={
              popup === 'granted'
                ? 'border-2 border-green-500 bg-green-950/90 mx-5 px-5 py-4 text-center font-mono text-lg font-bold tracking-widest sm:px-10 sm:py-6 text-green-400 sm:text-4xl'
                : 'border-2 border-red-500 bg-red-950/90 mx-5 px-5 py-4 text-center font-mono text-lg font-bold tracking-widest sm:px-10 sm:py-6 text-red-400 sm:text-4xl'
            }
          >
            {popup === 'granted' ? tx('ACCESS GRANTED') : tx('ACCESS DENIED')}
          </div>
        </div>
      )}
    </ToolStage>
  )
}

/* ---------------- Hacked screen ---------------- */

const HACK_STEPS = [
  'Bypassing firewall',
  'Injecting payload into kernel',
  'Disabling antivirus services',
  'Decrypting password vault',
  'Escalating privileges to root',
  'Copying /home/user/Documents',
  'Copying browser history',
  'Uploading photos to remote server',
  'Opening reverse shell',
  'Overwriting boot sector',
  'Activating webcam stream',
  'Encrypting local drives',
]

function fakeLogLine(random: () => number) {
  const ip = `10.${Math.floor(random() * 255)}.${Math.floor(random() * 255)}.${Math.floor(random() * 255)}`
  const hex = Math.floor(random() * 0xffffffff).toString(16).padStart(8, '0').toUpperCase()
  const step = HACK_STEPS[Math.floor(random() * HACK_STEPS.length)]
  const status = random() < 0.85 ? tx('OK') : tx('RETRY')
  return `[${hex}] ${tx(step)} @ ${ip} ... ${status}`
}

export function HackedScreen() {
  const sidebar = Boolean(useStageHeading()?.sidebar)
  const [style, setStyle] = useState<'red' | 'green'>('red')
  const [headline, setHeadline] = useState(() => tx('SYSTEM HACKED'))
  const [siren, setSiren] = useState(false)
  const [showNote, setShowNote] = useState(true)
  const [lines, setLines] = useState<string[]>([])
  const [progress, setProgress] = useState(0)
  const [countdown, setCountdown] = useState(59)
  const sirenRef = useRef<{ context: AudioContext; osc: OscillatorNode } | null>(null)
  const red = style === 'red'
  const accent = red ? '#ff1f3d' : '#22ff88'

  // Fake logs and progress, generated after mount so prerendered HTML stays stable.
  useEffect(() => {
    let seed = Date.now() % 2147483646 || 1
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
    const id = window.setInterval(() => {
      setLines((list) => [...list.slice(-40), fakeLogLine(random)])
      setProgress((value) => (value >= 100 ? 0 : value + random() * 2.2))
    }, 140)
    const tick = window.setInterval(() => setCountdown((value) => (value <= 0 ? 59 : value - 1)), 1000)
    return () => {
      window.clearInterval(id)
      window.clearInterval(tick)
    }
  }, [])

  // Optional siren: a sine wave sweeping up and down, only after the user turns it on.
  useEffect(() => {
    if (!siren) return
    const Ctor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return
    const context = new Ctor()
    const osc = context.createOscillator()
    const lfo = context.createOscillator()
    const lfoGain = context.createGain()
    const gain = context.createGain()
    osc.type = 'sawtooth'
    osc.frequency.value = 800
    lfo.frequency.value = 0.8
    lfoGain.gain.value = 300
    gain.gain.value = 0.05
    lfo.connect(lfoGain).connect(osc.frequency)
    osc.connect(gain).connect(context.destination)
    osc.start()
    lfo.start()
    sirenRef.current = { context, osc }
    return () => {
      osc.stop()
      lfo.stop()
      void context.close()
      sirenRef.current = null
    }
  }, [siren])

  const step = HACK_STEPS[Math.floor((progress / 100) * HACK_STEPS.length) % HACK_STEPS.length]

  const restart = () => {
    setLines([])
    setProgress(0)
    setCountdown(59)
  }

  const styleControl = (
    <Segmented
      label="Style"
      value={style}
      onChange={setStyle}
      options={[
        { value: 'red', label: 'Red alert' },
        { value: 'green', label: 'Green terminal' },
      ]}
    />
  )
  const headlineControl = <TextInput label="Headline" value={headline} placeholder="SYSTEM HACKED" onChange={setHeadline} maxLength={24} />
  const noteControl = <Toggle label="Show “just kidding” note" checked={showNote} onChange={setShowNote} />
  const sirenControl = <Toggle label="Siren sound" checked={siren} onChange={setSiren} />

  return (
    <ToolStage
      label="Hacked screen simulation"
      tone="dark"
      reserveHeadingSpace={!sidebar}
      doubleClickFullscreen
      badge="Simulation"
      className="bg-black"
      controls={
        sidebar ? (
          <>
            <ControlRow>
              {styleControl}
              {headlineControl}
            </ControlRow>
            <ControlRow>
              {sirenControl}
              {noteControl}
              <ActionButton onClick={restart}>
                <RotateCcw aria-hidden="true" />
                {tx('Restart')}
              </ActionButton>
            </ControlRow>
          </>
        ) : (
          <ControlRow>
            {styleControl}
            {sirenControl}
            <MoreMenu>
              {headlineControl}
              {noteControl}
            </MoreMenu>
          </ControlRow>
        )
      }
    >
      <div className="relative size-full overflow-hidden font-mono" style={{ color: accent }}>
        {/* Scrolling logs behind everything. */}
        <div className="absolute inset-0 flex flex-col justify-end p-3 text-[10px] leading-snug opacity-45 sm:text-xs">
          {lines.map((line, index) => (
            <p key={index} className="truncate">
              {line}
            </p>
          ))}
        </div>
        {/* Scanlines and a pulsing vignette. */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0 2px, transparent 2px 4px), radial-gradient(ellipse at center, transparent 40%, ${red ? 'rgba(120,0,0,0.65)' : 'rgba(0,60,20,0.6)'} 100%)`,
          }}
        />
        <div className="relative flex size-full flex-col items-center justify-center gap-3 px-4 pb-10 text-center sm:gap-4">
          <p className="hack-blink text-[10px] font-bold tracking-[0.08em] sm:text-sm sm:tracking-[0.3em]">{tx('⚠ WARNING ⚠ SECURITY BREACH DETECTED ⚠')}</p>
          <p
            className="hack-glitch text-[1.75rem] font-black uppercase leading-none tracking-tight text-white sm:text-6xl md:text-7xl"
            style={{ textShadow: `0 0 24px ${accent}` }}
          >
            {headline || tx('SYSTEM HACKED')}
          </p>
          <div className="w-full max-w-md rounded border px-3 py-2 text-left text-xs sm:text-sm" style={{ borderColor: accent, background: 'rgba(0,0,0,0.75)' }}>
            <p className="truncate">&gt; {tx(step)}…</p>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-sm border" style={{ borderColor: accent }}>
              <div className="h-full" style={{ width: `${Math.min(100, progress)}%`, background: accent }} />
            </div>
            <p className="mt-1.5 flex justify-between">
              <span>{tx('{n}% complete').replace('{n}', String(Math.min(100, Math.floor(progress))))}</span>
              <span className="hack-blink">00:{String(countdown).padStart(2, '0')}</span>
            </p>
            {showNote && <p className="mt-1.5 text-[10px] opacity-60 sm:text-xs">{tx('Just kidding — this is a harmless prank screen. Press Esc to exit.')}</p>}
          </div>
        </div>
      </div>
    </ToolStage>
  )
}

/* ---------------- Zoom lighting ---------------- */

const LIGHT_PRESETS = [
  { kelvin: 3000, label: 'Warm' },
  { kelvin: 4500, label: 'Neutral' },
  { kelvin: 6500, label: 'Daylight' },
] as const

export function ZoomLighting() {
  const [kelvin, setKelvin] = useState(4500)
  const [useCustom, setUseCustom] = useState(false)
  const [custom, setCustom] = useState('#ffd1dc')
  const [brightness, setBrightness] = useState(100)
  const [mode, setMode] = useState<'full' | 'frame'>('full')
  const [frame, setFrame] = useState(14)
  const color = useCustom ? custom : kelvinToRgb(kelvin).css

  return (
    <ToolStage
      label="Video call lighting"
      tone="light"
      reserveHeadingSpace
      doubleClickFullscreen
      style={{ background: color }}
      controls={
        <>
          <Slider label="Brightness" value={brightness} min={20} max={100} onChange={setBrightness} format={(v) => `${v}%`} />
          <div className="flex flex-wrap items-center gap-1.5">
              {LIGHT_PRESETS.map((preset) => (
                <ActionButton
                  key={preset.kelvin}
                  aria-pressed={!useCustom && kelvin === preset.kelvin}
                  onClick={() => {
                    setKelvin(preset.kelvin)
                    setUseCustom(false)
                  }}
                  className={!useCustom && kelvin === preset.kelvin ? 'ring-2 ring-primary' : undefined}
                >
                  <span className="size-3 rounded-full ring-1 ring-black/20" style={{ background: kelvinToRgb(preset.kelvin).css }} aria-hidden="true" />
                  {tx(preset.label)}
                </ActionButton>
              ))}
          </div>
          <MoreMenu>
            <Slider
              label="Color temperature"
              value={kelvin}
              min={2700}
              max={6500}
              step={100}
              onChange={(value) => {
                setKelvin(value)
                setUseCustom(false)
              }}
              format={(v) => (useCustom ? 'Custom color' : `${v} K`)}
            />
            <Toggle label="Custom color" checked={useCustom} onChange={setUseCustom} />
            {useCustom && <ColorInput label="Light color" value={custom} onChange={setCustom} />}
            <Segmented
              label="Mode"
              value={mode}
              onChange={setMode}
              options={[
                { value: 'full', label: 'Full light' },
                { value: 'frame', label: 'Frame' },
              ]}
            />
            {mode === 'frame' && <Slider label="Frame width" value={frame} min={6} max={30} onChange={setFrame} format={(v) => `${v}%`} />}
          </MoreMenu>
        </>
      }
    >
      {/* Dimming is an overlay, so the page title stays readable whatever the brightness. */}
      <div className="relative size-full">
        {mode === 'frame' && (
          <div
            className="absolute flex items-center justify-center rounded-2xl bg-neutral-950 p-4 text-center text-xs text-white/55 sm:text-sm"
            style={{ inset: `${frame / 2}% ${frame}%` }}
          >
            <p className="max-w-xs">{tx('Put your call window here, or use this screen as a light facing you.')}</p>
          </div>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: 1 - brightness / 100 }} />
    </ToolStage>
  )
}

/* ---------------- Ring light ---------------- */

const RING_TINTS = [
  { value: 'temp', label: 'White' },
  { value: '#ffb3c7', label: 'Pink' },
  { value: '#b3d4ff', label: 'Blue' },
  { value: '#d9b3ff', label: 'Purple' },
] as const

export function RingLight() {
  const [size, setSize] = useState(70)
  const [thickness, setThickness] = useState(12)
  const [kelvin, setKelvin] = useState(5000)
  const [tint, setTint] = useState<(typeof RING_TINTS)[number]['value']>('temp')
  const [brightness, setBrightness] = useState(100)
  const [fillCenter, setFillCenter] = useState(false)
  const [surround, setSurround] = useState<'black' | 'dim'>('black')
  const color = tint === 'temp' ? kelvinToRgb(kelvin).css : tint

  return (
    <ToolStage
      label="Ring light"
      tone="dark"
      reserveHeadingSpace
      doubleClickFullscreen
      className={surround === 'black' ? 'bg-black' : 'bg-neutral-800'}
      controls={
        <>
          <Slider label="Brightness" value={brightness} min={20} max={100} onChange={setBrightness} format={(v) => `${v}%`} />
          <Segmented label="Color" value={tint} onChange={setTint} options={RING_TINTS} />
          <MoreMenu>
            <Slider label="Ring size" value={size} min={30} max={98} onChange={setSize} format={(v) => `${v}%`} />
            <Slider label="Thickness" value={thickness} min={3} max={30} onChange={setThickness} format={(v) => `${v}%`} />
            {tint === 'temp' && (
              <Slider label="Color temperature" value={kelvin} min={2700} max={6500} step={100} onChange={setKelvin} format={(v) => `${v} K`} />
            )}
            <Toggle label="Fill center" checked={fillCenter} onChange={setFillCenter} />
            <Segmented
              label="Background"
              value={surround}
              onChange={setSurround}
              options={[
                { value: 'black', label: 'Black' },
                { value: 'dim', label: 'Gray' },
              ]}
            />
          </MoreMenu>
        </>
      }
    >
      {/* Bottom padding keeps the ring clear of the double-tap hint. */}
      <div className="flex size-full items-center justify-center pb-10" style={{ containerType: 'size' }}>
        <div
          aria-hidden="true"
          className="rounded-full"
          style={{
            width: `${size}cqmin`,
            height: `${size}cqmin`,
            border: `${(thickness / 100) * size}cqmin solid ${color}`,
            background: fillCenter ? color : 'transparent',
            boxShadow: `0 0 ${size * 0.12}cqmin ${color}, inset 0 0 ${size * 0.08}cqmin ${color}`,
            opacity: brightness / 100,
          }}
        />
      </div>
    </ToolStage>
  )
}

/* ---------------- Visual noise ---------------- */

const NOISE_PALETTES = {
  aurora: [
    [10, 20, 60],
    [20, 180, 160],
    [140, 80, 220],
  ],
  ember: [
    [20, 5, 5],
    [200, 60, 20],
    [255, 190, 80],
  ],
  mono: [
    [8, 8, 8],
    [110, 110, 110],
    [230, 230, 230],
  ],
} as const

export function VisualNoise() {
  const reducedMotion = usePrefersReducedMotion()
  const [style, setStyle] = useState<'fog' | 'plasma' | 'grain'>('fog')
  const [palette, setPalette] = useState<keyof typeof NOISE_PALETTES>('aurora')
  const [scale, setScale] = useState(3)
  const [speed, setSpeed] = useState(4)
  const [isPaused, setIsPaused] = useState(false)
  const timeRef = useRef(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const running = !isPaused && !reducedMotion

  const draw = () => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const w = canvas.width
    const h = canvas.height
    const image = context.createImageData(w, h)
    const data = image.data
    const t = timeRef.current
    const colors = NOISE_PALETTES[palette]
    const freq = 0.02 * (6 - scale)
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let v: number
        if (style === 'grain') {
          v = Math.random() * 0.35 + 0.5 + 0.25 * Math.sin(x * freq + t) * Math.cos(y * freq - t * 0.7)
        } else if (style === 'plasma') {
          v =
            (Math.sin(x * freq * 1.3 + t) +
              Math.sin(y * freq * 1.1 - t * 1.2) +
              Math.sin((x + y) * freq * 0.7 + t * 0.6) +
              Math.sin(Math.hypot(x - w / 2, y - h / 2) * freq + t)) /
              8 +
            0.5
        } else {
          v =
            (Math.sin(x * freq + t * 0.5) * Math.cos(y * freq * 0.8 + t * 0.3) +
              0.5 * Math.sin(x * freq * 2.1 - t * 0.4 + Math.sin(y * freq * 1.7 + t * 0.2)) +
              0.25 * Math.cos(y * freq * 3.3 + t * 0.6)) /
              3.5 +
            0.5
        }
        v = Math.max(0, Math.min(1, v))
        const [a, b] = v < 0.5 ? [colors[0], colors[1]] : [colors[1], colors[2]]
        const f = v < 0.5 ? v * 2 : (v - 0.5) * 2
        const i = (y * w + x) * 4
        data[i] = a[0] + (b[0] - a[0]) * f
        data[i + 1] = a[1] + (b[1] - a[1]) * f
        data[i + 2] = a[2] + (b[2] - a[2]) * f
        data[i + 3] = 255
      }
    }
    context.putImageData(image, 0, 0)
  }

  useAnimationFrame((delta) => {
    timeRef.current += (delta / 1000) * speed * 0.25
    draw()
  }, running)

  useEffect(() => {
    if (!running) draw()
  })

  return (
    <ToolStage
      label="Animated visual noise"
      className="bg-black"
      controls={
        <>
          <ControlRow>
            <Segmented
              label="Style"
              value={style}
              onChange={setStyle}
              options={[
                { value: 'fog', label: 'Fog' },
                { value: 'plasma', label: 'Plasma' },
                { value: 'grain', label: 'Grain' },
              ]}
            />
            <ActionButton onClick={() => setIsPaused((value) => !value)} aria-pressed={isPaused}>
              {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
              {isPaused ? tx('Resume') : tx('Pause')}
            </ActionButton>
            <MoreMenu>
              <Segmented
                label="Palette"
                value={palette}
                onChange={setPalette}
                options={[
                  { value: 'aurora', label: 'Aurora' },
                  { value: 'ember', label: 'Ember' },
                  { value: 'mono', label: 'Mono' },
                ]}
              />
              <Slider label="Scale" value={scale} min={1} max={5} onChange={setScale} />
              <Slider label="Speed" value={speed} min={1} max={10} onChange={setSpeed} />
            </MoreMenu>
          </ControlRow>
        </>
      }
    >
      <canvas ref={canvasRef} width={160} height={90} aria-hidden="true" className="absolute inset-0 size-full" />
    </ToolStage>
  )
}

/* ---------------- Color cycle ---------------- */

const STEP_COLORS = ['#FF0000', '#FF8000', '#FFFF00', '#00FF00', '#00FFFF', '#0000FF', '#8000FF', '#FF00FF']

export function ColorCycle() {
  const reducedMotion = usePrefersReducedMotion()
  const [mode, setMode] = useState<'smooth' | 'step'>('smooth')
  const [speed, setSpeed] = useState(3)
  const [isPaused, setIsPaused] = useState(false)
  const [hue, setHue] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const elapsed = useRef(0)
  const effectiveSpeed = reducedMotion ? Math.min(speed, 2) : speed

  useAnimationFrame((delta) => {
    if (mode === 'smooth') setHue((value) => (value + delta * 0.006 * effectiveSpeed) % 360)
    else {
      elapsed.current += delta
      if (elapsed.current > 3000 / effectiveSpeed) {
        elapsed.current = 0
        setStepIndex((value) => (value + 1) % STEP_COLORS.length)
      }
    }
  }, !isPaused)

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === ' ' && !isTypingTarget(event.target)) {
        event.preventDefault()
        setIsPaused((value) => !value)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const background = mode === 'smooth' ? `hsl(${hue.toFixed(1)} 100% 50%)` : STEP_COLORS[stepIndex]

  return (
    <ToolStage
      label="Color cycle"
      style={{ background, transition: mode === 'step' ? 'background 0.4s ease' : undefined }}
      controls={
        <ControlRow>
          <Segmented
            label="Mode"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'smooth', label: 'Smooth rainbow' },
              { value: 'step', label: 'Stepped colors' },
            ]}
          />
          <Slider label="Speed" value={speed} min={1} max={10} onChange={setSpeed} />
          <ActionButton onClick={() => setIsPaused((value) => !value)} aria-pressed={isPaused}>
            {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            {isPaused ? tx('Resume') : tx('Pause')}
          </ActionButton>
        </ControlRow>
      }
    >
      <span className="sr-only">{tx('Color cycling screen')}</span>
    </ToolStage>
  )
}

/* ---------------- Gradient ---------------- */

const GRADIENT_PRESETS = [
  { label: 'Sunset', colors: ['#ff7e5f', '#feb47b', '#6a3093'] },
  { label: 'Ocean', colors: ['#2193b0', '#6dd5ed', '#0f2027'] },
  { label: 'Mint', colors: ['#00b09b', '#96c93d', '#e0f7c0'] },
  { label: 'Night', colors: ['#0f0c29', '#302b63', '#24243e'] },
] as const

export function GradientScreen() {
  const reducedMotion = usePrefersReducedMotion()
  const [colors, setColors] = useState<[string, string, string]>(['#ff7e5f', '#feb47b', '#6a3093'])
  const [useMiddle, setUseMiddle] = useState(true)
  const [type, setType] = useState<'linear' | 'radial'>('linear')
  const [angle, setAngle] = useState(135)
  const [isAnimated, setIsAnimated] = useState(false)
  const [drift, setDrift] = useState(0)

  useAnimationFrame((delta) => setDrift((value) => (value + delta * 0.01) % 360), isAnimated && !reducedMotion)

  const stops = useMiddle ? colors : [colors[0], colors[2]]
  const currentAngle = (angle + drift) % 360
  const background =
    type === 'linear' ? `linear-gradient(${currentAngle}deg, ${stops.join(', ')})` : `radial-gradient(circle at center, ${stops.join(', ')})`

  const setColor = (index: 0 | 1 | 2) => (value: string) =>
    setColors((list) => {
      const next = [...list] as [string, string, string]
      next[index] = value
      return next
    })

  const download = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 1920
    canvas.height = 1080
    const context = canvas.getContext('2d')
    if (!context) return
    let gradient: CanvasGradient
    if (type === 'linear') {
      const rad = ((currentAngle - 90) * Math.PI) / 180
      const half = Math.abs(960 * Math.cos(rad)) + Math.abs(540 * Math.sin(rad))
      gradient = context.createLinearGradient(960 - Math.cos(rad) * half, 540 - Math.sin(rad) * half, 960 + Math.cos(rad) * half, 540 + Math.sin(rad) * half)
    } else {
      gradient = context.createRadialGradient(960, 540, 0, 960, 540, Math.hypot(960, 540))
    }
    stops.forEach((color, index) => gradient.addColorStop(index / (stops.length - 1), color))
    context.fillStyle = gradient
    context.fillRect(0, 0, 1920, 1080)
    downloadCanvas(canvas, 'gradient-1920x1080.png')
  }

  return (
    <ToolStage
      label="Gradient screen"
      style={{ background }}
      controls={
        <>
          <div className="flex flex-wrap gap-2" role="group" aria-label={tx('Presets')}>
            {GRADIENT_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setColors([...preset.colors])}
                className="inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-sm hover:bg-accent"
              >
                <span aria-hidden="true" className="size-4 rounded-full" style={{ background: `linear-gradient(135deg, ${preset.colors.join(', ')})` }} />
                {tx(preset.label)}
              </button>
            ))}
          </div>
          <MoreMenu>
            <ColorInput label="Start" value={colors[0]} onChange={setColor(0)} />
            {useMiddle && <ColorInput label="Middle" value={colors[1]} onChange={setColor(1)} />}
            <ColorInput label="End" value={colors[2]} onChange={setColor(2)} />
            <Toggle label="Middle color" checked={useMiddle} onChange={setUseMiddle} />
            <Segmented
              label="Type"
              value={type}
              onChange={setType}
              options={[
                { value: 'linear', label: 'Linear' },
                { value: 'radial', label: 'Radial' },
              ]}
            />
            {type === 'linear' && <Slider label="Angle" value={angle} min={0} max={360} onChange={setAngle} format={(v) => `${v}°`} />}
            <Toggle label="Animate" checked={isAnimated} onChange={setIsAnimated} />
            <ActionButton onClick={download}>{tx('Download PNG')}</ActionButton>
          </MoreMenu>
        </>
      }
    >
      <span className="sr-only">{tx('Gradient preview')}</span>
    </ToolStage>
  )
}
