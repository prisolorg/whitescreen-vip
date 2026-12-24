import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Color Contrast Checker page (English). The main keyword sits in the H1 only; other headings describe the
 * task. Order follows search demand: color contrast checker / contrast checker / color contrast (~66K) → wcag contrast
 * checker / ratio (~12K) → accessibility and ADA color checks (~8.5K) → contrast in design, text and finding colors (~1.7K).
 * Brand names and whole-website accessibility checkers (a different tool) are left out.
 * Facts match ContrastChecker: Text and Background fields with a color picker and hex input (6-digit codes apply as you type,
 * 3-digit codes on Enter or leaving the field, invalid codes revert); defaults #767676 on #FFFFFF; Swap; Lightness slider opens from a color's label; More options: Vision (preview only) and Copy link (?text=&bg=); ratio rounded down
 * to two decimals; five verdicts (Normal AA 4.5, Normal AAA 7, Large AA 3, Large AAA 4.5, UI components 3); a suggestion
 * targets AA below 4.5:1 and AAA below 7:1, keeps hue and saturation and changes only the text color's lightness.
 */
export function ContrastCheckerGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: color contrast checker / contrast checker / colour contrast checker / contrast test / analyzer (~52K) */}
      <Section wide id="how-heading" title="Checking Color Pairs">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Pick a Text color with the swatch, or type or paste a hex code such as #1A73E8.</li>
          <li>Set the Background color the same way.</li>
          <li>Read the ratio and the AA and AAA badges, while the preview shows a small web page (headline, body text, a link, buttons and an input) in your colors.</li>
          <li>If a level fails, press the suggested color button, or tap Text or Background to fine-tune it with a Lightness slider. Swap flips the two colors.</li>
          <li>Under More options, Vision previews your colors as people with color blindness see them, and Copy link saves the pair in a link you can share.</li>
        </ol>
        <p className={p}>
          The color contrast checker opens with #767676 on white, the lightest gray that still passes AA for normal text on a white page.
        </p>
        <h3 className={h3}>Short Hex Codes</h3>
        <p className={p}>
          Six-digit codes apply as you type. Three-digit codes like #333 apply when you press Enter or leave the field, and anything that
          isn&apos;t a valid hex code turns the field red, then goes back to the last good color.
        </p>
        <h3 className={h3}>Accessible Color Suggestions</h3>
        <p className={p}>
          Below 4.5:1 the button offers a color that passes AA; between 4.5:1 and 7:1 it offers one that passes AAA. It keeps the hue and
          saturation of your text color and moves only its lightness, by as little as needed, so a brand blue stays blue. The background
          never changes.
        </p>
      </Section>

      {/* Cluster: wcag contrast checker / wcag color contrast / contrast ratio / contrast ratio checker (~10K) */}
      <Section wide id="wcag-heading" title="WCAG Contrast Levels">
        <p className={p}>WCAG 2 sets these minimum ratios, and each one has its own badge in the results card:</p>
        <Table
          caption="WCAG contrast requirements"
          head={['Level', 'Normal text', 'Large text', 'UI components and graphics']}
          rows={[
            ['AA (the usual target)', '4.5:1', '3:1', '3:1'],
            ['AAA (enhanced)', '7:1', '4.5:1', 'No extra requirement'],
          ]}
        />
        <ul className={ul}>
          <li>Large text means at least 24px regular, or about 18.7px (14pt) bold.</li>
          <li>UI components include button borders, input outlines, focus rings and meaningful icons.</li>
          <li>Logos and purely decorative text have no contrast requirement.</li>
        </ul>
      </Section>

      {/* Cluster: contrast ratio / color contrast ratio / contrast calculator / how to measure contrast (~4.5K) */}
      <Section wide id="ratio-heading" title="Contrast Ratio Formula">
        <p className={p}>
          Contrast ratio compares the relative luminance (perceived brightness) of two colors, from 1:1 for identical colors to 21:1 for
          black on white:
        </p>
        <p className={p}>
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">ratio = (L1 + 0.05) / (L2 + 0.05)</code>, where L1 is the
          lighter color&apos;s luminance.
        </p>
        <p className={p}>
          The color contrast checker rounds down to two decimals, never up: 4.499:1 shows as 4.49:1 and fails AA, as WCAG intends.
          Text and background can be entered either way round; the result is the same.
        </p>
      </Section>

      {/* Cluster: accessibility color checker / ada color checker / ada compliant colors / color accessibility (~8.5K) */}
      <Section wide id="ada-heading" title="ADA Color Compliance">
        <p className={p}>
          The ADA doesn&apos;t list approved colors. In practice, WCAG 2 level AA is the usual benchmark for accessible colors, and US
          Section 508 points to it too. A pair that passes AA here meets the color part of that.
        </p>
        <h3 className={h3}>Single-Pair Limits</h3>
        <ul className={ul}>
          <li>Whole websites: the color contrast checker tests one pair at a time, not every page.</li>
          <li>Text over images, gradients or transparent colors: check the lightest and darkest area behind the text.</li>
          <li>Other WCAG rules, such as not using color alone to show meaning.</li>
        </ul>
      </Section>

      {/* Cluster: how to use contrast in design / high contrast text / text contrast / contrast color finder (~1.4K) */}
      <Section wide id="design-heading" title="Common Contrast Failures">
        <ul className={ul}>
          <li>Placeholder text, disabled buttons and light gray captions fail more often than headings, so run them through the color contrast checker first.</li>
          <li>Dark mode needs its own check; a pair that works on white may fail on dark gray.</li>
          <li>Brand colors that fail for text still work as accents or backgrounds behind white or black text.</li>
          <li>Pure white on pure black can feel harsh in long text; slightly off-white or off-black still passes AAA.</li>
        </ul>
        <p className={p}>
          To see how colors look on your actual display, try the <Link href="/screen-color-test" className={link}>screen color test</Link>.
        </p>
      </Section>
    </div>
  )
}
