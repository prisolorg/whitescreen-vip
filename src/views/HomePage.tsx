import { HomeTool } from '@/components/home/home-tool'
import { ScreenStudio } from '@/components/screen-studio/screen-studio'
import { InlineAd } from '@/components/tool-ads'
import { HomeSidePanels, TryNextGallery } from '@/components/try-next-gallery'
import { useTranslation } from '@/lib/i18n'
import { usesStudioLayout } from '@/lib/studio-layout'

/** The interactive part of the homepage (hydrated): the white screen tool and the tool gallery. */
export function HomePage() {
  const { t } = useTranslation()
  if (usesStudioLayout('white')) {
    return (
      <section aria-labelledby="screen-heading" data-wide-page data-compact-header className="mx-auto flex max-w-[1316px] flex-col gap-3 px-3 pb-8 sm:px-6">
        {/* 728×90 above the tool on tablets and desktops (phones keep the tool first). */}
        <InlineAd className="mx-auto hidden md:flex" />
        {/* No colour row, side ad or gallery: the Colors and More checks cards sit in the right column. */}
        <ScreenStudio
          initialColorId="white"
          title={t('homeTitle', 'White Screen')}
          focus
          rail
          grown
          attached
          swatches={false}
          side={<HomeSidePanels currentSlug="white-screen" />}
        />
      </section>
    )
  }
  return (
    <>
      <HomeTool />
      <div className="mx-auto max-w-7xl px-3 pb-10 pt-2 sm:px-6">
        <TryNextGallery currentSlug="white-screen" />
      </div>
    </>
  )
}
