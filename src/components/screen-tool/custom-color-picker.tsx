'use client'

import { useId, useState } from 'react'
import { cn } from '@/lib/utils'
import { normalizeHex } from '@/lib/screen-colors'
import { useTranslation } from '@/lib/i18n'

type CustomColorPickerProps = {
  value: string
  isSelected: boolean
  onChange: (hex: string) => void
  onSelect: () => void
  /** 'plain': no box, reads like a row value (swatch dot + grey hex) for settings-style rows. */
  variant?: 'box' | 'plain'
}

export function CustomColorPicker({ value, isSelected, onChange, onSelect, variant = 'box' }: CustomColorPickerProps) {
  const plain = variant === 'plain'
  const { t } = useTranslation()
  const pickerId = useId()
  const hexId = useId()
  const [draft, setDraft] = useState(value)
  const [lastValue, setLastValue] = useState(value)

  if (value !== lastValue) {
    setLastValue(value)
    setDraft(value)
  }

  const isDraftValid = normalizeHex(draft) !== null

  const commitDraft = () => {
    const hex = normalizeHex(draft)
    if (hex) onChange(hex)
    else setDraft(value)
  }

  return (
    <div
      className={cn(
        plain
          ? 'flex h-8 items-center gap-1.5'
          : 'flex h-8 sm:h-9 items-center gap-1.5 sm:gap-2 rounded-lg border bg-background pl-1.5 pr-1 shadow-xs',
        !plain && isSelected && 'border-foreground/40 bg-accent ring-1 ring-foreground/20',
      )}
    >
      <label htmlFor={pickerId} className={cn('relative cursor-pointer shrink-0', plain ? 'size-5' : 'size-5 sm:size-6')}>
        <span className="sr-only">{t('chooseCustomColor', 'Choose a custom color')}</span>
        <span
          className={cn('absolute inset-0 ring-1 ring-black/10', plain ? 'rounded-full ring-inset ring-foreground/20' : 'rounded-md')}
          style={{ backgroundColor: value }}
          aria-hidden="true"
        />
        <input
          id={pickerId}
          type="color"
          value={value.toLowerCase()}
          onChange={(event) => onChange(event.target.value.toUpperCase())}
          onClick={onSelect}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
      </label>
      <label htmlFor={hexId} className="sr-only">
        {t('customColorHex', 'Custom color hex code')}
      </label>
      <input
        id={hexId}
        type="text"
        inputMode="text"
        autoComplete="off"
        spellCheck={false}
        maxLength={7}
        value={draft}
        aria-invalid={!isDraftValid}
        onChange={(event) => setDraft(event.target.value)}
        onFocus={onSelect}
        onBlur={commitDraft}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing || event.keyCode === 229) return
          if (event.key === 'Enter') commitDraft()
        }}
        className={cn(
          'h-8 rounded-md bg-transparent uppercase outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:text-destructive',
          plain ? 'w-[4.25rem] px-1 text-right text-[13px] tabular-nums text-foreground/60 hover:bg-foreground/[0.06] focus:bg-background focus:text-foreground' : 'w-20 px-1.5 font-mono text-sm',
        )}
      />
    </div>
  )
}
