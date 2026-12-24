'use client'

import { Children, createContext, useContext, useId, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { tx } from '@/lib/tx'

/** True inside the compact one-row control bar: controls render as slim single-line versions. */
export const InRowContext = createContext(false)
const useInRow = () => useContext(InRowContext)

/**
 * True inside the settings card beside the stage (sidebar layout, see ToolStage): controls render as
 * Settings-style rows, a ControlRow is one inset group of rows.
 */
export const PanelContext = createContext(false)
const usePanel = () => useContext(PanelContext)
/** Shared look of the sidebar settings card (also used by ToolStage). */
export const PANEL_GROUP = 'flex grow flex-col overflow-hidden rounded-xl bg-foreground/[0.045] ring-1 ring-inset ring-foreground/[0.06] [&>*+*]:border-t [&>*+*]:border-foreground/[0.08]'
export const PANEL_ROW = 'flex grow items-center justify-between gap-3 px-3.5 py-2.5 text-[14px] font-medium'

export function ControlRow({ children, className }: { children: ReactNode; className?: string }) {
  const inRow = useInRow()
  if (usePanel()) return <div className={PANEL_GROUP}>{children}</div>
  return <div className={cn(inRow ? 'contents' : 'flex flex-wrap items-end gap-4', !inRow && className)}>{children}</div>
}

type SliderProps = {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  format?: (value: number) => string
  className?: string
}

export function Slider({ label, value, min, max, step = 1, onChange, format, className }: SliderProps) {
  const id = useId()
  const inRow = useInRow()
  if (usePanel())
    return (
      <div className="flex grow flex-col justify-center gap-2 px-3.5 py-2.5">
        <div className="flex items-center justify-between gap-3 text-[14px] font-medium">
          <label htmlFor={id}>{tx(label)}</label>
          <output htmlFor={id} className="tabular-nums text-foreground/60">{format ? format(value) : value}</output>
        </div>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="studio-range w-full text-foreground"
          style={{ ['--fill' as string]: `${((value - min) / (max - min || 1)) * 100}%` }}
        />
      </div>
    )
  if (inRow)
    return (
      <div className={cn('tb-slider flex min-w-[180px] flex-1 items-center gap-2.5 text-sm', className)}>
        <label htmlFor={id} className="tb-slider-label whitespace-nowrap font-semibold">
          {tx(label)}
        </label>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="h-2 min-w-0 flex-1 cursor-pointer accent-foreground"
        />
        <output htmlFor={id} className="tb-slider-out whitespace-nowrap font-mono text-xs text-muted-foreground">
          {format ? format(value) : value}
        </output>
      </div>
    )
  return (
    <div className={cn('flex min-w-40 flex-1 flex-col gap-1.5', className)}>
      <div className="flex items-center justify-between gap-2 text-sm">
        <label htmlFor={id} className="font-medium">
          {tx(label)}
        </label>
        <output htmlFor={id} className="font-mono text-xs text-muted-foreground">
          {format ? format(value) : value}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer accent-primary"
      />
    </div>
  )
}

type SegmentedProps<T extends string> = {
  label: string
  value: T
  options: readonly { value: T; label: string }[]
  onChange: (value: T) => void
}

export function Segmented<T extends string>({ label, value, options, onChange }: SegmentedProps<T>) {
  const inRow = useInRow()
  if (usePanel()) {
    // Many choices: the label on its own line and the choices across the full row underneath.
    const wide = options.length > 3
    // Long labels go two by two, always when they are too long for a computer's card, otherwise only on phones.
    const longest = Math.max(...options.map((option) => tx(option.label).length))
    // Three or fewer choices with long names (German, say): on phones, the label above and the choices on their own full row.
    const tightOnPhone = !wide && options.reduce((sum, option) => sum + tx(option.label).length, 0) > 24
    const columns = longest > 12 ? 'grid-cols-2' : longest > 7 ? 'grid-cols-2 sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none' : 'grid-flow-col auto-cols-fr'
    return (
      <fieldset className={cn(PANEL_ROW, wide && 'flex-col items-stretch justify-center gap-2', tightOnPhone && 'max-sm:flex-col max-sm:items-stretch max-sm:gap-2')}>
        <legend className={wide ? 'float-left w-full' : cn('float-left', tightOnPhone && 'max-sm:w-full')}>{tx(label)}</legend>
        <div
          className={cn(
            'gap-0.5 rounded-lg bg-foreground/[0.07] p-0.5',
            wide ? cn('grid', columns) : 'flex shrink-0',
            // Phones: each choice as wide as its name, sharing the row, and wrapping when long names (German, say) still don't fit.
            tightOnPhone && 'max-sm:flex-wrap [&>button]:max-sm:flex-auto [&>button]:max-sm:px-1.5',
          )}
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={option.value === value}
              onClick={() => onChange(option.value)}
              className={cn(
                'h-7 whitespace-nowrap rounded-md px-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1',
                option.value === value ? 'bg-background font-semibold shadow-sm ring-1 ring-foreground/10' : 'text-foreground/70 hover:text-foreground',
              )}
            >
              {tx(option.label)}
            </button>
          ))}
        </div>
      </fieldset>
    )
  }
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className={inRow ? 'sr-only' : 'mb-1.5 text-sm font-medium'}>{tx(label)}</legend>
      <div className={cn('flex flex-wrap gap-1 rounded-lg p-1', inRow ? 'rounded-xl bg-muted' : 'border bg-muted/50')}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={cn(
              'h-8 rounded-md px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-1',
              option.value === value
                ? 'bg-background font-medium shadow-sm ring-1 ring-border'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {tx(option.label)}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

type ColorInputProps = {
  label: string
  value: string
  onChange: (value: string) => void
  /** Ready-made colors shown before the free choice (settings card only). */
  presets?: readonly string[]
}

export function ColorInput({ label, value, onChange, presets = [] }: ColorInputProps) {
  const id = useId()
  const inRow = useInRow()
  if (usePanel()) {
    const swatch = 'size-6 shrink-0 cursor-pointer rounded-full ring-1 ring-inset ring-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:size-8'
    const chosen = 'outline-2 outline-offset-2 outline-foreground/80'
    const isCustom = !presets.includes(value)
    return (
      <div className={PANEL_ROW}>
        <label htmlFor={id}>{tx(label)}</label>
        <div className="flex items-center gap-2.5">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              aria-label={preset}
              aria-pressed={preset === value}
              onClick={() => onChange(preset)}
              className={cn(swatch, preset === value && chosen)}
              style={{ background: preset }}
            />
          ))}
          <span
            className={cn(swatch, 'relative overflow-hidden', isCustom && chosen)}
            style={{ background: isCustom ? value : 'conic-gradient(#ef4444, #eab308, #22c55e, #06b6d4, #6366f1, #ec4899, #ef4444)' }}
          >
            <input id={id} type="color" value={value} onChange={(event) => onChange(event.target.value)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
          </span>
        </div>
      </div>
    )
  }
  return (
    <div className={cn('flex gap-1.5', inRow ? 'items-center gap-2' : 'flex-col')}>
      <label htmlFor={id} className={cn('text-sm', inRow ? 'whitespace-nowrap font-semibold' : 'font-medium')}>
        {tx(label)}
      </label>
      <div className="flex h-10 items-center gap-2 rounded-lg border bg-background pl-1.5 pr-3 pointer-coarse:h-12 pointer-coarse:pl-0.5">
        <input
          id={id}
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="size-7 cursor-pointer rounded-md border-0 bg-transparent p-0 pointer-coarse:size-11"
        />
        <span className="tb-hex font-mono text-xs uppercase text-muted-foreground">{value}</span>
      </div>
    </div>
  )
}

type TextInputProps = {
  label: string
  value: string
  onChange: (value: string) => void
  maxLength?: number
  placeholder?: string
  className?: string
}

export function TextInput({ label, value, onChange, maxLength, placeholder, className }: TextInputProps) {
  const id = useId()
  const inRow = useInRow()
  if (usePanel())
    return (
      <div className={cn(PANEL_ROW, className)}>
        <label htmlFor={id} className="shrink-0">{tx(label)}</label>
        <input
          id={id}
          type="text"
          value={value}
          maxLength={maxLength}
          placeholder={placeholder && tx(placeholder)}
          onChange={(event) => onChange(event.target.value)}
          className="h-9 w-56 min-w-0 rounded-lg border border-foreground/15 bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:h-11 pointer-coarse:text-base"
        />
      </div>
    )
  return (
    <div className={cn('flex min-w-48 flex-1 gap-1.5', inRow ? 'items-center gap-2' : 'flex-col', className)}>
      <label htmlFor={id} className={cn('text-sm', inRow ? 'whitespace-nowrap font-semibold' : 'font-medium')}>
        {tx(label)}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        maxLength={maxLength}
        placeholder={placeholder && tx(placeholder)}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>
  )
}

type ToggleProps = { label: string; checked: boolean; onChange: (checked: boolean) => void }

export function Toggle({ label, checked, onChange }: ToggleProps) {
  const panel = usePanel()
  if (panel)
    // Settings-style switch: the whole row is the label.
    return (
      <label className={cn(PANEL_ROW, 'cursor-pointer')}>
        {tx(label)}
        <input type="checkbox" role="switch" checked={checked} onChange={(event) => onChange(event.target.checked)} className="peer sr-only" />
        <span
          aria-hidden="true"
          className="relative h-[26px] w-[44px] shrink-0 rounded-full bg-foreground/20 transition-colors after:absolute after:left-[3px] after:top-[3px] after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-blue-600 peer-checked:after:translate-x-[18px] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-600"
        />
      </label>
    )
  // The whole row is the label, so the tap target is the full row (44px tall on touch screens), not the 16px box.
  return (
    <label className="flex h-10 cursor-pointer items-center gap-2 text-sm font-medium pointer-coarse:h-11">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="size-4 cursor-pointer accent-primary" />
      {tx(label)}
    </label>
  )
}

type ActionButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline'
}

export function ActionButton({ variant = 'outline', className, children, ...props }: ActionButtonProps) {
  if (usePanel())
    // Settings-style action row: label on the left, its icon on the right.
    return (
      <button
        type="button"
        {...props}
        aria-label={props['aria-label'] && tx(props['aria-label'])}
        title={props.title && tx(props.title)}
        className={cn(PANEL_ROW, 'w-full flex-row-reverse text-left transition-colors hover:bg-foreground/[0.04] disabled:opacity-50 [&_svg]:size-4 [&_svg]:opacity-70', className)}
      >
        {Children.map(children, (child) => (typeof child === 'string' ? <span className="mr-auto">{tx(child)}</span> : child))}
      </button>
    )
  return (
    <button
      type="button"
      {...props}
      aria-label={props['aria-label'] && tx(props['aria-label'])}
      title={props.title && tx(props.title)}
      className={cn(
        'inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4',
        variant === 'primary'
          ? 'bg-primary text-primary-foreground hover:bg-primary/90'
          : 'border bg-background hover:bg-accent',
        className,
      )}
    >
      {Children.map(children, (child) => (typeof child === 'string' ? tx(child) : child))}
    </button>
  )
}
