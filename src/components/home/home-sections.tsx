import { ColorImage } from '@/components/color-image'
import { InlineAd } from '@/components/tool-ads'
import { usesStudioLayout } from '@/lib/studio-layout'
import { ToolGlanceBlock } from '@/components/tool-glance'
import { ratingFor } from '@/lib/rating-snapshot'
import { TOOL_GLANCE } from '@/lib/tool-content/glance'
import { SCREEN_COLORS } from '@/lib/screen-colors'
import { WhiteScreenGuide } from '@/components/home/white-screen-guide'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

export const HOMEPAGE_FAQS = [
  {
    question: 'How do I make my display fully white?',
    answer:
      'Open WhiteScreen.vip, select white, and activate fullscreen mode where supported by your browser.',
  },
  {
    question: 'Does it work on phones and tablets?',
    answer:
      'Yes. Open the tool in any modern mobile browser on a phone or tablet. Rotate to landscape for a wider light, and swipe or tap Exit to leave fullscreen. Available fullscreen behavior depends on your device and browser.',
  },
  {
    question: 'Does a white screen drain battery?',
    answer:
      'On OLED and AMOLED screens, full white uses the most power because every pixel is lit, so lower the Brightness slider for long sessions. On LCD screens the backlight draws about the same power for any color, so your device brightness matters more than the color.',
  },
  {
    question: 'Why does my screen keep turning off?',
    answer:
      "Your device's sleep timer, battery-saving settings, or browser restrictions may turn off the display. Check your power settings and use a Keep Awake feature if the website and browser support it.",
  },
  {
    question: 'Is a bright screen safe for OLED displays?',
    answer:
      "Avoid leaving a bright static image on an OLED display for extended periods. Follow the manufacturer's recommendations for brightness and screen use. No browser feature can guarantee that burn-in will be prevented.",
  },
    {
    question: 'Live screen or downloaded image: which do I need?',
    answer:
      'Use the live screen to check or light your actual display. Download the image when you need a file for a wallpaper, a video timeline or offline use. Both start as #FFFFFF, and the download keeps the brightness and warmth you picked.',
  },
  {
    question: 'Is WhiteScreen.vip free to use?',
    answer:
      'WhiteScreen.vip is completely free to use online in your web browser. All screen colors, tests, and image download features are accessible without requiring registration, account creation, or software installation.',
  },
] as const

export function HomeSections() {
  const howToUseSteps = [
    { step: 1, title: 'Go Full Screen', description: 'Double-tap the screen or press F to go full screen. On a phone, tap the fullscreen icon.' },
    { step: 2, title: 'Set Brightness and Warmth', description: 'Use the Brightness slider and pick Cool, Neutral or Warm.' },
    { step: 3, title: 'Keep It On', description: 'Turn on Keep screen awake so the display does not sleep.' },
    { step: 4, title: 'Exit', description: 'Press Esc or double-tap again.' },
  ]

  const troubleshootingItems = [
    {
      title: 'Page Not Loading or Staying Blank',
      description:
        'Refresh the page, check your internet connection, and make sure JavaScript is enabled. Try another supported browser if the screen remains blank.',
    },
    {
      title: "Fullscreen Mode Won't Open",
      description:
        'Click or tap the fullscreen button again. Some browsers require direct user interaction and may restrict fullscreen behavior on mobile devices.',
    },
    {
      title: 'White Looks Yellow or Gray',
      description:
        "A tint or power-saving setting is changing the white. Switch off the modes in the brightness table's last column, then check HDR and your monitor's color mode.",
      linkHref: '/screen-color-test',
      linkLabel: 'Test screen colors →',
    },
    {
      title: "Color Doesn't Fill the Display",
      description:
        'Browser controls, device orientation, and fullscreen restrictions can affect the visible area. Try the fullscreen control or rotate your phone to landscape.',
    },
  ]

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* 1. What Is a White Screen? Answer first, then the image and the first ad. */}
      <div>
        <ToolGlanceBlock name="White Screen" heading="What Is a White Screen?" featuresHeading="Key Features" benefitsHeading="Why People Use It" glance={TOOL_GLANCE['white-screen']} rating={ratingFor('/')} />
        {/* Studio layout test: the phone's first ad comes after this first content section. */}
        {usesStudioLayout('white') && <InlineAd className="mx-auto my-6 px-3 md:hidden" />}
        <ColorImage color={SCREEN_COLORS[0]} name="White Screen" />
      </div>

      {/* 2. How to Open It in Fullscreen */}
      <section aria-labelledby="how-heading" className="mx-auto max-w-5xl px-3 sm:px-6">
        <div className="rounded-2xl border border-border bg-muted/20 p-5 sm:p-7">
          <div className="mb-6">
            <h2
              id="how-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-foreground"
            >
              How to Open It in Fullscreen
            </h2>
          </div>

          <ol className="space-y-3 sm:space-y-4">
            {howToUseSteps.map((step) => (
              <li
                key={step.step}
                className="flex items-start gap-3.5 rounded-xl border border-border/80 bg-card p-3.5 sm:p-4 text-xs sm:text-sm"
              >
                <span className="flex size-6 sm:size-7 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground shrink-0 mt-0.5">
                  {step.step}
                </span>
                <div className="leading-relaxed">
                  <strong className="font-semibold text-foreground">{step.title}: </strong>
                  <span className="text-muted-foreground">{step.description}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Keyword-led sections: bright, blank / pure, light, background images, white screen test. */}
      <WhiteScreenGuide />

      {/* Not Working? Quick Fixes */}
      <section aria-labelledby="problems-heading" className="mx-auto max-w-5xl px-3 sm:px-6">
        <div className="mb-6">
          <h2
            id="problems-heading"
            className="text-xl sm:text-2xl font-bold tracking-tight text-foreground"
          >
            Not Working? Quick Fixes
          </h2>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {troubleshootingItems.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-2xs hover:border-border/80 transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="font-semibold text-sm sm:text-base text-foreground mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
              {item.linkHref && (
                <div className="mt-3 pt-2 border-t border-border/40">
                  <Link
                    href={item.linkHref}
                    className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                  >
                    <span>{item.linkLabel}</span>
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6. Frequently Asked Questions */}

      <section aria-labelledby="faq-heading" className="mx-auto max-w-5xl px-3 sm:px-6">
        <div className="mb-6">
          <h2
            id="faq-heading"
            className="text-xl sm:text-2xl font-bold tracking-tight text-foreground"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {HOMEPAGE_FAQS.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 sm:px-5 py-3.5 sm:py-4 font-medium transition-colors hover:bg-muted/40 [&::-webkit-details-marker]:hidden">
                <h3 className="text-xs sm:text-sm font-semibold text-foreground">
                  {faq.question}
                </h3>
                <ChevronDown
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-4 sm:px-5 pb-4 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
