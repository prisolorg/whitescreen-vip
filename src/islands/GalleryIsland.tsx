import { Providers } from './Providers'
import { TryNextGallery } from '@/components/try-next-gallery'
import { InlineAd } from '@/components/tool-ads'
import { STUDIO_TOOL_PAGES } from '@/lib/studio-layout'
import { getTool } from '@/lib/tools'

/** "Try next" tool gallery right under a tool, above the fold; hydrates when it comes into view. */
export default function GalleryIsland({ url, slug }: { url: string; slug: string }) {
  return (
    <Providers url={url}>
      <section className="pb-8 pt-1">
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          {/* Studio layout: the gallery sits inside the tool column (ToolPage); only the ad is left here. */}
          {!STUDIO_TOOL_PAGES && <TryNextGallery currentSlug={slug} />}
          {/* Studio layout: the first ad on desktop and tablet comes after the gallery; phones get theirs later. */}
          {/* Tool pages have their 728×90 above the tool instead. */}
          {STUDIO_TOOL_PAGES && getTool(slug).category === 'screen-tests' && getTool(slug).swatch && <InlineAd className="mt-6 hidden md:flex" />}
        </div>
      </section>
    </Providers>
  )
}
