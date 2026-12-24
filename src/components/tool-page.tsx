import type { ReactNode } from 'react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { STUDIO_BAND, StageHeadingContext } from '@/components/screen-stage/stage-parts'
import { ToolRatingPrompt } from '@/components/tool-rating'
import { HomeSidePanels, TryNextGallery, type SideVariant } from '@/components/try-next-gallery'
import { PRANK_SIDEBAR_SLUGS, STUDIO_TOOL_PAGES, TEST_SIDEBAR_SLUGS, UTILITY_SIDEBAR_SLUGS, SCREENSAVER_SIDEBAR_SLUGS, LIGHT_SOUND_SIDEBAR_SLUGS } from '@/lib/studio-layout'
import { cn } from '@/lib/utils'
import { HeaderAd, InlineAd, RailAd, ToolWithAds } from '@/components/tool-ads'
import { getTool, toolPath } from '@/lib/tools'
import { getCategory } from '@/lib/tool-categories'
import { getToolContent } from '@/lib/tool-content'
import { COLOR_HUB_NAMES, hubForTool } from '@/lib/hubs'
import { useTranslation } from '@/lib/i18n'
import { tx } from '@/lib/tx'
import { getLocalizedCategory, getLocalizedTool } from '@/lib/localized-tools'
import { toolH1 } from '@/lib/tool-content/h1'

export function toolMetadata(slug: string): Record<string, unknown> {
  const tool = getTool(slug)
  const content = getToolContent(slug)
  const path = toolPath(slug)
  return {
    title: { absolute: content.title },
    description: tool.description,
    keywords: tool.keywords,
    alternates: { canonical: path },
    openGraph: { type: 'website', title: content.title, description: tool.description, url: path },
    twitter: { card: 'summary_large_image', title: content.title, description: tool.description },
  }
}

/** The interactive part of a tool page (hydrated): breadcrumbs and the tool itself. The next links are GalleryIsland. */
export function ToolPage({ slug, children }: { slug: string; children: ReactNode }) {
  const { t, language } = useTranslation()
  const tool = getTool(slug)
  const localizedTool = getLocalizedTool(tool, language)
  const category = getCategory(tool.category)
  const localizedCat = getLocalizedCategory(category, language)
  const hub = hubForTool(tool)
  const hubName = language === 'en' && hub ? hub.name : hub?.group === 'colors' ? COLOR_HUB_NAMES[language][0] : localizedCat.name

  // English pages can lead with a broader keyword than the tool name (see TOOL_H1_EN).
  const heading = toolH1(slug, language, localizedTool.name)

  // Every tool category gets the side card layout; their card lists the most relevant tools of the same kind.
  const sideVariant: SideVariant | null =
    tool.category === 'fake-screens' ? 'pranks'
      : tool.category === 'screen-tests' && !tool.swatch ? 'tests'
        : tool.category === 'screen-tests' ? null
          : tool.category
  if (
    (sideVariant === 'pranks' && PRANK_SIDEBAR_SLUGS.has(slug)) ||
    (sideVariant === 'tests' && TEST_SIDEBAR_SLUGS.has(slug)) ||
    (sideVariant === 'utilities' && UTILITY_SIDEBAR_SLUGS.has(slug)) ||
    (sideVariant === 'screensavers' && SCREENSAVER_SIDEBAR_SLUGS.has(slug)) ||
    (sideVariant === 'light-sound' && LIGHT_SOUND_SIDEBAR_SLUGS.has(slug))
  ) {
    // Sidebar layout, as on the colour screens: title (with a 728×90 beside it on wide desktops), the prank on the
    // left with its settings card on the right (ToolStage draws both), the other pranks in a row underneath.
    const kbd = 'inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-foreground/[0.06] px-1.5 font-sans text-[11px] font-semibold text-foreground/80 ring-1 ring-inset ring-foreground/15 shadow-[0_1px_0_rgba(0,0,0,0.08)]'
    return (
      <section aria-labelledby="screen-heading" className="pb-2">
        <div data-wide-page="" data-compact-header="" className="mx-auto max-w-[1316px] px-3 sm:px-6">
          <div className={cn('flex flex-col gap-y-3', STUDIO_BAND, 'pt-2.5 sm:pt-3')}>
            <header className="flex items-center justify-between gap-6">
              <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center lg:items-start lg:text-left">
                <h1 id="screen-heading" className="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl xl:text-4xl">
                  {heading}
                </h1>
                <p className="hidden items-center gap-1.5 text-[13px] text-foreground/70 [@media(hover:hover)]:flex">
                  {slug === 'hacker-typer' ? (
                    // Every key types code here, F included.
                    tx('Type any key to start')
                  ) : (
                    <>
                      {tx('Press')} <kbd className={kbd}>F</kbd> {tx('for fullscreen')}
                    </>
                  )}
                  <span aria-hidden="true" className="text-foreground/30">·</span>
                  <kbd className={kbd}>Esc</kbd> {tx('to exit')}
                </p>
                <p className="text-[13px] text-foreground/70 [@media(hover:hover)]:hidden">{sideVariant === 'tests' && slug !== 'contrast-checker' ? tx('Set it up, then tap Start test.') : tx('Set it up, then tap Go fullscreen.')}</p>
              </div>
              <HeaderAd className="shrink-0" />
            </header>
            <StageHeadingContext.Provider value={{ title: heading, studio: true, attached: true, sidebar: true }}>{children}</StageHeadingContext.Provider>
            <HomeSidePanels currentSlug={slug} variant={sideVariant} row className="mt-1" />
            <ToolRatingPrompt />
          </div>
        </div>
      </section>
    )
  }

  if (STUDIO_TOOL_PAGES && sideVariant) {
    // Prank screens: same as the colour screens: the 728×90 above, the tool on the left (about 60%) and the
    // Prank screens card (most relevant pranks) on the right, exactly as tall as the tool. No Try next gallery or side ad.
    return (
      <section aria-labelledby="screen-heading" className="pb-2">
        <div data-wide-page="" data-compact-header="" className="mx-auto flex max-w-[1316px] flex-col gap-3 px-3 sm:px-6">
          <InlineAd className="mx-auto hidden md:flex" />
          <div className={cn('grid gap-x-6 gap-y-2 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]', STUDIO_BAND, 'pt-2.5 sm:pt-3')}>
            <header className="flex flex-col items-center gap-1 text-center lg:col-start-1 lg:row-start-1">
              <h1 id="screen-heading" className="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl">
                {heading}
              </h1>
            </header>
            <div className="flex min-w-0 flex-col gap-2 lg:col-start-1 lg:row-start-2">
              <StageHeadingContext.Provider value={{ title: heading, studio: true, attached: true }}>{children}</StageHeadingContext.Provider>
            </div>
            <div className="mt-4 lg:relative lg:col-start-2 lg:row-start-2 lg:mt-0">
              <div className="lg:absolute lg:inset-0">
                <HomeSidePanels currentSlug={slug} variant={sideVariant} />
              </div>
            </div>
            <div className="lg:col-start-1 lg:row-start-3">
              <ToolRatingPrompt />
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (STUDIO_TOOL_PAGES) {
    // Studio layout: same as the colour screens: title on top, the tool sized so its controls stay above
    // the fold, and the 300×600 ad beside it on desktop. No breadcrumbs, subtitle or rating row, so the
    // related tools start right under the tool, around the fold.
    return (
      <section aria-labelledby="screen-heading" className="pb-2">
        <div data-wide-page="" data-compact-header="" className="mx-auto max-w-[1316px] px-3 sm:px-6">
          <div className={cn('grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]', STUDIO_BAND, 'pt-2.5 sm:pt-3')}>
            <div className="flex min-w-0 flex-col gap-2">
              <header className="flex flex-col items-center gap-1 text-center">
                <h1 id="screen-heading" className="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {heading}
                </h1>
              </header>
              <StageHeadingContext.Provider value={{ title: heading, studio: true, attached: true }}>{children}</StageHeadingContext.Provider>
              <ToolRatingPrompt />
              {/* Related tools right under the controls, beside the ad, so they start above the fold. */}
              <TryNextGallery currentSlug={slug} video toolLayout className="mt-3" />
            </div>
            <RailAd />
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section aria-labelledby="screen-heading" className="pb-2 pt-3 sm:pt-4">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-3 sm:px-6">
          <Breadcrumbs
            items={[
              { label: t('home', 'Home'), href: '/' },
              { label: hubName, href: hub?.path ?? `/tools#${category.id}` },
              { label: localizedTool.name, href: toolPath(slug) },
            ]}
          />
          {/* The stage shows the page title on itself, like the color screens. */}
          <StageHeadingContext.Provider value={{ title: localizedTool.name, intro: localizedTool.description }}>
            <ToolWithAds>{children}</ToolWithAds>
          </StageHeadingContext.Provider>
        </div>
      </section>

    </>
  )
}
