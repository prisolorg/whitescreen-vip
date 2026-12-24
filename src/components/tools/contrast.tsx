'use client'

import { tx } from '@/lib/tx'
import { useContext, useEffect, useId, useState } from 'react'
import { ArrowLeftRight, Check, ChevronDown, Link2, Wand2, X } from 'lucide-react'
import { ToolStage } from '@/components/tool-kit/tool-stage'
import { ActionButton, ControlRow, PANEL_GROUP, PANEL_ROW, PanelContext, Slider } from '@/components/tool-kit/controls'
import { CompactSelect } from '@/components/tool-kit/compact'
import { useStageHeading } from '@/components/screen-stage/stage-parts'
import { cn } from '@/lib/utils'

/* ---------------- Color math (WCAG 2 relative luminance and contrast ratio) ---------------- */

/** Accepts "#abc", "abc", "#aabbcc" or "aabbcc"; returns "#aabbcc" in lowercase, or null. */
export function normalizeHex(input: string): string | null {
  const value = input.trim().replace(/^#/, '').toLowerCase()
  if (/^[0-9a-f]{3}$/.test(value)) return `#${value.split('').map((c) => c + c).join('')}`
  if (/^[0-9a-f]{6}$/.test(value)) return `#${value}`
  return null
}

const channel = (hex: string, index: number) => parseInt(hex.slice(1 + index * 2, 3 + index * 2), 16) / 255
const linear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)

export function luminance(hex: string) {
  return 0.2126 * linear(channel(hex, 0)) + 0.7152 * linear(channel(hex, 1)) + 0.0722 * linear(channel(hex, 2))
}

export function contrastRatio(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Rounded down, so a ratio that fails (4.499) never shows as passing (4.5). */
const formatRatio = (ratio: number) => `${String(Math.floor(ratio * 100) / 100)}:1`

function toHsl(hex: string): [number, number, number] {
  const [r, g, b] = [0, 1, 2].map((i) => channel(hex, i))
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l * 100]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h * 60, s * 100, l * 100]
}

function fromHsl(h: number, s: number, l: number) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    const c = l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))
    return Math.round(c * 255).toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

/** The text color with the same hue and saturation, lightened or darkened as little as possible to reach `target`. */
export function suggestColor(text: string, background: string, target: number) {
  const [h, s, l] = toHsl(text)
  const find = (step: number) => {
    for (let next = l; next >= 0 && next <= 100; next += step) {
      const hex = fromHsl(h, s, next)
      if (contrastRatio(hex, background) >= target) return { hex, delta: Math.abs(next - l) }
    }
    return null
  }
  const options = [find(-0.5), find(0.5)].filter((option): option is { hex: string; delta: number } => option !== null)
  options.sort((a, b) => a.delta - b.delta)
  return options[0]?.hex ?? null
}

/* ---------------- Controls ---------------- */

function HexField({
  label,
  value,
  onChange,
  open,
  onToggle,
}: {
  label: string
  value: string
  onChange: (hex: string) => void
  open?: boolean
  onToggle?: () => void
}) {
  const id = useId()
  const [draft, setDraft] = useState(value)
  useEffect(() => setDraft(value), [value])
  const isValid = normalizeHex(draft) !== null
  const panel = useContext(PanelContext)
  const textInput = (
    <input
      id={id}
      type="text"
      inputMode="text"
      spellCheck={false}
      maxLength={7}
      value={draft}
      aria-invalid={!isValid}
      aria-label={panel ? `${tx(label)}: ${tx('hex code')}` : undefined}
      onChange={(event) => {
        setDraft(event.target.value)
        // Apply full 6-digit codes while typing; a 3-digit code could still be the start of a 6-digit one.
        const typed = event.target.value.trim().replace(/^#/, '')
        const hex = typed.length === 6 ? normalizeHex(typed) : null
        if (hex) onChange(hex)
      }}
      onBlur={() => {
        // Short codes (#333) apply when leaving the field; anything invalid reverts.
        const hex = normalizeHex(draft)
        if (hex && hex !== value) onChange(hex)
        else setDraft(value)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter') event.currentTarget.blur()
      }}
      className={panel ? 'w-[4.75rem] bg-transparent font-mono text-[13px] uppercase outline-none' : 'w-[4.5rem] bg-transparent font-mono text-sm uppercase outline-none pointer-coarse:h-11'}
    />
  )
  // Sidebar settings card: the label opens a Lightness slider under the row; on the right, a round swatch and the hex code.
  if (panel) {
    const [h, s, l] = toHsl(value)
    return (
      <>
        <div className={PANEL_ROW}>
          <button type="button" onClick={onToggle} aria-expanded={open} className="-my-1 inline-flex items-center gap-1.5 py-1 text-left">
            {tx(label)}
            <ChevronDown aria-hidden="true" className={cn('size-3.5 opacity-50 transition-transform', open && 'rotate-180')} />
          </button>
          <div className={cn('-my-1 flex h-8 items-center gap-2 rounded-lg bg-foreground/[0.07] pl-1.5 pr-2', open && 'ring-1 ring-primary/60', !isValid && 'ring-1 ring-destructive')}>
            <span className="relative size-5 shrink-0 overflow-hidden rounded-full ring-1 ring-inset ring-foreground/25" style={{ background: value }}>
              <input
                type="color"
                aria-label={`${tx(label)}: ${tx('color picker')}`}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="absolute inset-0 size-full cursor-pointer opacity-0"
              />
            </span>
            {textInput}
          </div>
        </div>
        {open && (
          <Slider
            label="Lightness"
            value={Math.round(l)}
            min={0}
            max={100}
            onChange={(next) => onChange(fromHsl(h, s, next))}
            format={(v) => `${v}%`}
          />
        )}
      </>
    )
  }
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="tb-field-label whitespace-nowrap text-sm font-semibold">
        {tx(label)}
      </label>
      <div title={tx(label)} className={cn('flex h-10 items-center gap-1.5 rounded-lg border bg-background pl-1.5 pr-2 pointer-coarse:h-12 pointer-coarse:pl-0.5', !isValid && 'border-destructive')}>
        <input
          type="color"
          aria-label={`${tx(label)}: ${tx('color picker')}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="size-7 cursor-pointer rounded-md border-0 bg-transparent p-0 pointer-coarse:size-11"
        />
        {textInput}
      </div>
    </div>
  )
}

function Badge({ need, ratio }: { need: number | null; ratio: number }) {
  if (need === null) return <span className="text-neutral-400">—</span>
  const pass = ratio >= need
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-1.5 py-px text-[11px] font-bold sm:px-2 sm:py-0.5 sm:text-xs',
        pass ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800',
      )}
    >
      {pass ? <Check aria-hidden="true" className="size-3.5" /> : <X aria-hidden="true" className="size-3.5" />}
      <span className="max-sm:sr-only">{pass ? tx('Pass') : tx('Fail')}</span>
    </span>
  )
}

/* ---------------- Color vision simulation (applied to the preview only; the ratio always uses the real colors) ---------------- */

type Vision = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia'
const VISION_OPTIONS: { value: Vision; label: string }[] = [
  { value: 'none', label: 'Normal' },
  { value: 'protanopia', label: 'Red-blind' },
  { value: 'deuteranopia', label: 'Green-blind' },
  { value: 'tritanopia', label: 'Blue-blind' },
  { value: 'achromatopsia', label: 'No color' },
]
const VISION_MATRIX: Record<Exclude<Vision, 'none'>, string> = {
  protanopia: '0.567 0.433 0 0 0 0.558 0.442 0 0 0 0 0.242 0.758 0 0 0 0 0 1 0',
  deuteranopia: '0.625 0.375 0 0 0 0.7 0.3 0 0 0 0 0.3 0.7 0 0 0 0 0 1 0',
  tritanopia: '0.95 0.05 0 0 0 0 0.433 0.567 0 0 0 0.475 0.525 0 0 0 0 0 1 0',
  achromatopsia: '0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 0 0 0 1 0',
}

/* ---------------- Contrast Checker ---------------- */

export function ContrastChecker() {
  const sidebar = Boolean(useStageHeading()?.sidebar)
  const filterId = useId().replace(/:/g, '')
  const [text, setText] = useState('#767676')
  const [background, setBackground] = useState('#ffffff')
  const [openField, setOpenField] = useState<'text' | 'background' | null>(null)
  const [moreOpen, setMoreOpen] = useState(false)
  const [vision, setVision] = useState<Vision>('none')
  const [copied, setCopied] = useState(false)
  const ratio = contrastRatio(text, background)
  const target = ratio < 4.5 ? 4.5 : ratio < 7 ? 7 : null
  const suggestion = target ? suggestColor(text, background, target) : null

  // A shared link (?text=1a73e8&bg=ffffff) opens with those colors.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const sharedText = normalizeHex(params.get('text') ?? '')
    const sharedBg = normalizeHex(params.get('bg') ?? '')
    if (sharedText) setText(sharedText)
    if (sharedBg) setBackground(sharedBg)
  }, [])

  const copyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}?text=${text.slice(1)}&bg=${background.slice(1)}`
    void navigator.clipboard?.writeText(url).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    })
  }
  const swap = () => {
    setText(background)
    setBackground(text)
  }
  const swapButton = (
    <ActionButton onClick={swap}>
      <ArrowLeftRight aria-hidden="true" />
      {tx('Swap')}
    </ActionButton>
  )

  return (
    <ToolStage
      label="Color contrast checker"
      tone={luminance(background) > 0.18 ? 'light' : 'dark'}
      badge=""
      reserveHeadingSpace={!sidebar}
      style={{ background }}
      controls={
        sidebar ? (
          // Settings card (sidebar layout): the two colors and Swap; Lightness opens from a color's label, extras sit under More options.
          <>
            <ControlRow>
              <HexField label="Text" value={text} onChange={setText} open={openField === 'text'} onToggle={() => setOpenField((f) => (f === 'text' ? null : 'text'))} />
              <HexField
                label="Background"
                value={background}
                onChange={setBackground}
                open={openField === 'background'}
                onToggle={() => setOpenField((f) => (f === 'background' ? null : 'background'))}
              />
              {swapButton}
            </ControlRow>
            {/* Extras group keeps its own height, so the closed row doesn't stretch to fill the card. */}
            <div className={cn(PANEL_GROUP, 'grow-0')}>
              <button type="button" onClick={() => setMoreOpen((o) => !o)} aria-expanded={moreOpen} className={cn(PANEL_ROW, 'text-muted-foreground hover:text-foreground')}>
                {tx('More options')}
                <ChevronDown aria-hidden="true" className={cn('size-4 transition-transform', moreOpen && 'rotate-180')} />
              </button>
              {moreOpen && <CompactSelect label="Vision" value={vision} options={VISION_OPTIONS} onChange={setVision} />}
              {moreOpen && (
                <ActionButton onClick={copyLink}>
                  {copied ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
                  {copied ? tx('Copied') : tx('Copy link')}
                </ActionButton>
              )}
            </div>
          </>
        ) : (
          <ControlRow>
            <HexField label="Text" value={text} onChange={setText} />
            <HexField label="Background" value={background} onChange={setBackground} />
            {swapButton}
          </ControlRow>
        )
      }
    >
      <svg aria-hidden="true" className="absolute size-0">
        {vision !== 'none' && (
          <filter id={filterId} colorInterpolationFilters="linearRGB">
            <feColorMatrix type="matrix" values={VISION_MATRIX[vision]} />
          </filter>
        )}
      </svg>
      <div className="flex size-full flex-col items-stretch justify-center gap-2 px-3 py-2 sm:flex-row sm:items-center sm:gap-6 sm:px-8 sm:pb-3">
        {/* A small web page in the chosen colors. On phones it shrinks to a headline and buttons so the results fit the stage. */}
        <div
          className="flex min-w-0 items-center gap-3 rounded-lg border border-dashed px-2.5 py-2 sm:flex-1 sm:flex-col sm:items-stretch sm:gap-2 sm:p-4"
          style={{ color: text, background, borderColor: `${text}55`, filter: vision !== 'none' ? `url(#${filterId})` : undefined }}
        >
          <div className="flex items-center justify-between text-[11px] font-semibold max-sm:hidden">
            <span>{tx('Your site')}</span>
            <span className="font-normal">{tx('Home')} · {tx('Pricing')} · {tx('Blog')}</span>
          </div>
          <div className="min-w-0 flex-1 sm:flex-none">
          <p className="text-base font-bold leading-tight sm:mt-2 sm:text-3xl">{tx('Large text sample')}</p>
          <p className="text-xs leading-snug sm:mt-2 sm:text-base sm:leading-relaxed">
            <span className="sm:hidden">{tx('Normal body text sample.')}</span>
            <span className="max-sm:hidden">
              {tx('Normal body text, the size most of a page is set in. It needs the highest contrast to stay readable.')}{' '}
              <u>{tx('A text link')}</u>
            </span>
          </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:mt-1">
            <span className="rounded-md px-2.5 py-0.5 text-xs font-semibold sm:px-3 sm:py-1 sm:text-sm" style={{ background: text, color: background }}>
              {tx('Button')}
            </span>
            <span className="rounded-md border-2 px-2.5 py-0.5 text-xs font-semibold max-sm:hidden sm:px-3 sm:py-1 sm:text-sm" style={{ borderColor: text }}>
              {tx('Outline')}
            </span>
            <span className="w-24 rounded-md border px-2 py-0.5 text-xs opacity-90 max-sm:hidden sm:py-1 sm:text-sm" style={{ borderColor: text }}>
              {tx('Input')}
            </span>
          </div>
        </div>

        {/* Results, on a fixed card so they stay readable whatever the colors. */}
        <div className="w-full shrink-0 rounded-xl bg-white px-2.5 py-2 text-xs text-neutral-900 shadow-lg ring-1 ring-black/10 sm:max-w-[17rem] sm:p-4 sm:text-sm">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-500 sm:text-xs">{tx('Contrast ratio')}</p>
            <p className="font-mono text-xl font-bold tabular-nums sm:text-3xl" aria-live="polite">
              {formatRatio(ratio)}
            </p>
          </div>
          <table className="mt-1 w-full text-left sm:mt-2">
            <thead>
              <tr className="text-[11px] text-neutral-500 sm:text-xs">
                <th className="py-0.5 font-medium"><span className="sr-only">{tx('Level')}</span></th>
                <th className="py-0.5 font-medium">AA</th>
                <th className="py-0.5 font-medium">AAA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {(
                [
                  ['Normal text', 4.5, 7],
                  ['Large text', 3, 4.5],
                  ['UI components', 3, null],
                ] as const
              ).map(([label, aa, aaa]) => (
                <tr key={label}>
                  <td className="pr-2 sm:py-1">{tx(label)}</td>
                  <td className="sm:py-1"><Badge need={aa} ratio={ratio} /></td>
                  <td className="sm:py-1"><Badge need={aaa} ratio={ratio} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {suggestion && (
            <button
              type="button"
              onClick={() => setText(suggestion)}
              className="mt-1.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-neutral-200 px-2 py-1 text-xs max-sm:w-[calc(100%-2.5rem)] sm:mt-2 sm:py-1.5 font-semibold hover:bg-neutral-50"
            >
              <Wand2 aria-hidden="true" className="size-3.5" />
              <span className="inline-block size-3 rounded-sm ring-1 ring-black/15" style={{ background: suggestion }} />
              {(target === 4.5 ? tx('Use {hex} to pass AA') : tx('Use {hex} to pass AAA')).replace('{hex}', suggestion.toUpperCase())}
            </button>
          )}
        </div>
      </div>
    </ToolStage>
  )
}
