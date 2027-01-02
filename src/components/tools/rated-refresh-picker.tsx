'use client'

import { tx } from '@/lib/tx'
import { useEffect, useId, useState } from 'react'
import { cn } from '@/lib/utils'
import { PANEL_ROW, Toggle } from '@/components/tool-kit/controls'

/** The rates makers most often list: monitors and TVs, and phones or tablets. */
export const MONITOR_RATES = [60, 120, 144, 165, 240] as const
export const MOBILE_RATES = [60, 90, 120, 144, 165] as const
/** Every listed rate; the ones not in the current top five sit behind More rates. */
const ALL_RATES: readonly number[] = [60, 75, 90, 100, 120, 144, 165, 180, 240, 360, 1000]

const STORAGE_KEY = 'whitescreen:rated-refresh'

type Saved = { rated: number | null; mobile: boolean }

/** The rated refresh rate the visitor picked, remembered between visits. Phones and tablets start on the mobile rates. */
export function useRatedRefresh() {
  const [rated, setRated] = useState<number | null>(null)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null') as Saved | null
      if (saved) {
        setRated(typeof saved.rated === 'number' ? saved.rated : null)
        setMobile(Boolean(saved.mobile))
        return
      }
    } catch {
      // Ignore unreadable saved data.
    }
    setMobile(window.matchMedia('(pointer: coarse) and (max-width: 1024px)').matches)
  }, [])

  const save = (next: Saved) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Private mode: the choice still works for this visit.
    }
  }

  return {
    rated,
    mobile,
    setRated: (value: number | null) => {
      setRated(value)
      save({ rated: value, mobile })
    },
    setMobile: (value: boolean) => {
      setMobile(value)
      save({ rated, mobile: value })
    },
  }
}

export type Verdict = 'match' | 'below' | 'above'

/** Within about 3% (at least 2 Hz) counts as the rated rate. */
export function compareToRated(measured: number, rated: number): Verdict {
  const tolerance = Math.max(2, rated * 0.03)
  if (Math.abs(measured - rated) <= tolerance) return 'match'
  return measured < rated ? 'below' : 'above'
}

export const verdictText = (verdict: Verdict, rated: number) =>
  tx(verdict === 'match' ? 'Matches rated {hz} Hz' : verdict === 'below' ? 'Below rated {hz} Hz' : 'Above rated {hz} Hz').replace('{hz}', String(rated))

type PickerProps = {
  rated: number | null
  mobile: boolean
  onRated: (value: number | null) => void
  onMobile: (value: boolean) => void
  panel: boolean
}

/** A segmented bar of the top five rates, More rates for the rest, a Custom box, and a switch for phone or tablet rates. */
export function RatedRefreshPicker({ rated, mobile, onRated, onMobile, panel }: PickerProps) {
  const inputId = useId()
  const rates: readonly number[] = mobile ? MOBILE_RATES : MONITOR_RATES
  const moreRates = ALL_RATES.filter((rate) => !rates.includes(rate))
  const isCustom = rated !== null && !ALL_RATES.includes(rated)
  const [showMore, setShowMore] = useState(false)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  // A rate picked from More rates stays visible.
  const moreOpen = showMore || (rated !== null && moreRates.includes(rated))

  const commit = () => {
    const value = Math.round(Number(draft))
    if (value >= 20 && value <= 1000) onRated(value)
    setEditing(false)
  }

  const bar = (list: readonly number[], label: string) => (
    <div
      className="grid gap-0.5 rounded-lg bg-foreground/[0.07] p-0.5"
      style={{ gridTemplateColumns: `repeat(${list.length}, minmax(0, 1fr))` }}
      role="group"
      aria-label={label}
    >
      {list.map((rate) => (
        <button
          key={rate}
          type="button"
          aria-pressed={rated === rate}
          onClick={() => onRated(rated === rate ? null : rate)}
          className={cn(
            'h-8 min-w-0 rounded-md text-[13px] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-1',
            rated === rate ? 'bg-background font-semibold shadow-sm ring-1 ring-foreground/10' : 'text-foreground/70 hover:text-foreground',
          )}
        >
          {rate}
        </button>
      ))}
    </div>
  )

  const link = (active: boolean) =>
    cn('rounded text-[12.5px] font-medium underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2', active ? 'text-blue-600 dark:text-blue-400' : 'text-muted-foreground hover:text-foreground')

  const chips = (
    <div className="flex flex-col gap-2">
      {bar(rates, tx("Your device's refresh rate"))}
      {moreOpen && bar(moreRates, tx('More rates'))}
      <div className="flex min-h-7 items-center gap-4">
        <button type="button" aria-expanded={moreOpen} onClick={() => setShowMore(!moreOpen)} className={link(false)}>
          {moreOpen ? tx('Fewer rates') : tx('More rates')}
        </button>
        {editing ? (
          <>
            <label htmlFor={inputId} className="sr-only">{tx("Your device's refresh rate")} (Hz)</label>
            <input
              id={inputId}
              type="number"
              inputMode="numeric"
              min={20}
              max={1000}
              autoFocus
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onBlur={commit}
              onKeyDown={(event) => {
                if (event.key === 'Enter') commit()
                if (event.key === 'Escape') setEditing(false)
              }}
              placeholder="Hz"
              className="h-7 w-20 rounded-md bg-background px-2 text-center text-[13px] tabular-nums ring-1 ring-inset ring-foreground/25 [appearance:textfield] focus-visible:outline-2 [&::-webkit-inner-spin-button]:appearance-none"
            />
          </>
        ) : (
          <button
            type="button"
            aria-pressed={isCustom}
            onClick={() => {
              setDraft(isCustom ? String(rated) : '')
              setEditing(true)
            }}
            className={link(isCustom)}
          >
            {isCustom ? `${tx('Custom')}: ${rated} Hz` : tx('Custom')}
          </button>
        )}
      </div>
    </div>
  )

  if (panel)
    return (
      <>
        <div className={cn(PANEL_ROW, 'flex-col items-stretch gap-2')}>
          <span className="flex flex-col">
            <span>{tx("Your device's refresh rate")} <span className="font-normal text-muted-foreground">(Hz)</span></span>
            <span className="text-[12px] font-normal text-muted-foreground">{tx('As listed by the maker')}</span>
          </span>
          {chips}
        </div>
        <Toggle label={tx('Phone or tablet rates')} checked={mobile} onChange={onMobile} />
      </>
    )

  return (
    <div className="flex basis-full flex-col gap-2">
      <div className="flex items-center justify-between gap-3 text-sm font-medium">
        <span className="flex flex-col">
          <span>{tx("Your device's refresh rate")} <span className="font-normal text-muted-foreground">(Hz)</span></span>
          <span className="text-xs font-normal text-muted-foreground">{tx('As listed by the maker')}</span>
        </span>
        <Toggle label={tx('Phone or tablet rates')} checked={mobile} onChange={onMobile} />
      </div>
      {chips}
    </div>
  )
}
