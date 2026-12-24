import { ToolGlanceBlock, ToolSources } from '@/components/tool-glance'
import { InlineAd } from '@/components/tool-ads'
import { STUDIO_TOOL_PAGES } from '@/lib/studio-layout'
import { FaqList } from '@/components/faq-list'
import { JsonLd } from '@/components/json-ld'
import { RichText, plainText } from '@/components/rich-text'
import { getLearnMoreLinks } from '@/lib/learn-more'
import { articlePageText } from '@/lib/article-i18n/page-text'
import Link from 'next/link'
import { getTool, toolPath } from '@/lib/tools'
import { getCategory } from '@/lib/tool-categories'
import { getToolContent } from '@/lib/tool-content'
import { getToolGlance } from '@/lib/tool-content/glance'
import { aggregateRating, ratingFor } from '@/lib/rating-snapshot'
import { toolContentTranslations } from '@/lib/tool-content/i18n'
import { TOOL_META } from '@/lib/tool-content/meta'
import { TOOL_KEYWORD_GUIDES } from '@/lib/tool-content/keyword-guides'
import { TOOL_GLANCE_HEADING_EN, toolH1 } from '@/lib/tool-content/h1'
import { localizedGlanceHeading, localizedToolGuide } from '@/lib/tool-content/localized-guides'
import { AUTHOR } from '@/lib/author'
import { getLocalizedPath } from '@/lib/locale-routing'
import { absoluteUrl, siteConfig } from '@/lib/site'
import { useTranslation } from '@/lib/i18n'
import { getLocalizedCategory, getLocalizedTool } from '@/lib/localized-tools'

/** schema.org applicationCategory per tool category. */
const APP_CATEGORY: Record<string, string> = {
  'screen-tests': 'UtilitiesApplication',
  effects: 'MultimediaApplication',
  screensavers: 'MultimediaApplication',
  'fake-screens': 'EntertainmentApplication',
  utilities: 'UtilitiesApplication',
  'light-sound': 'MultimediaApplication',
}

/** The reading part of a tool page, rendered to static HTML with no JavaScript: schema, about, how-to, links and FAQ. */
export function ToolPageBody({ slug }: { slug: string }) {
  const { t, language } = useTranslation()
  const tool = getTool(slug)
  const localizedTool = getLocalizedTool(tool, language)
  const english = getToolContent(slug)
  // Other languages show only text that has been translated; untranslated pages are noindexed.
  const translated = language === 'en' ? undefined : toolContentTranslations(language)?.[slug]
  // Keyword-led pages (English, and translated ones where a guide exists): the guide replaces About, How-to
  // and Common uses, with their own FAQs.
  const keywordGuide = language === 'en' ? TOOL_KEYWORD_GUIDES[slug] : localizedToolGuide(language, slug)
  const heading = toolH1(slug, language, localizedTool.name)
  const content =
    language === 'en'
      ? { ...english, ...(keywordGuide && { faqs: keywordGuide.faqs }) }
      : keywordGuide
        ? { ...english, steps: [], useCases: [], faqs: keywordGuide.faqs }
        : { ...english, steps: translated?.steps ?? [], useCases: translated?.useCases ?? [], faqs: translated?.faqs ?? [] }
  const category = getCategory(tool.category)
  const localizedCat = getLocalizedCategory(category, language)
  // Articles are English-only, so the cross-links only appear on English pages.
  const learnMore = getLearnMoreLinks(toolPath(slug), language)
  const articleText = articlePageText(language)

  const glance = getToolGlance(slug, language)
  const pageUrl = absoluteUrl(getLocalizedPath(toolPath(slug), language))
  const appSchema = {
    '@context': 'https://schema.org',
    // A web app that is also software: eligible for software app rich results.
    '@type': ['WebApplication', 'SoftwareApplication'],
    '@id': `${pageUrl}#app`,
    name: heading,
    url: pageUrl,
    description: language === 'en' ? (TOOL_META[slug]?.[1] ?? localizedTool.description) : localizedTool.description,
    abstract: glance?.answer && plainText(glance.answer),
    applicationCategory: APP_CATEGORY[tool.category],
    applicationSubCategory: localizedCat.name,
    operatingSystem: 'Windows, macOS, Linux, ChromeOS, Android, iOS',
    browserRequirements: 'Requires a modern web browser with JavaScript',
    inLanguage: language === 'pt-br' ? 'pt-BR' : language,
    image: absoluteUrl(`/og/${slug}.png`),
    screenshot: absoluteUrl(`/og/${slug}.png`),
    featureList: glance?.features,
    isAccessibleForFree: true,
    creator: { '@type': 'Person', '@id': `${absoluteUrl(AUTHOR.path)}#person`, name: AUTHOR.name, url: absoluteUrl(AUTHOR.path) },
    publisher: { '@type': 'Organization', '@id': `${absoluteUrl('/')}#organization`, name: siteConfig.name, url: absoluteUrl('/') },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    // Real visitor ratings (snapshot at build), only once a tool has enough of them.
    ...aggregateRating(toolPath(slug)),
    ...(glance?.sources?.some((source) => source.url.includes('wikipedia.org')) && {
      about: glance.sources.filter((source) => source.url.includes('wikipedia.org')).map((source) => ({ '@type': 'Thing', name: source.label.replace(' (Wikipedia)', ''), sameAs: source.url })),
    }),
  }

  const faqSchema = content.faqs.length > 0 && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: plainText(faq.answer) },
    })),
  }

  const howToUseHeading = t('howToUse', 'How to use the {tool}').replace('{tool}', localizedTool.name)

  return (
    <>
      <JsonLd data={appSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      {glance && <ToolGlanceBlock name={heading} heading={language === 'en' ? TOOL_GLANCE_HEADING_EN[slug] : localizedGlanceHeading(language, slug)} {...(language === 'en' && ['broken-screen', 'fake-google-meet', 'zoom-lighting', 'dvd-screensaver', 'hacker-typer'].includes(slug) ? { featuresHeading: 'Key Features', benefitsHeading: 'Why People Use It' } : {})} glance={glance} rating={ratingFor(toolPath(slug))} />}
      {/* Studio layout: the phone's first ad comes after this first content section. */}
      {STUDIO_TOOL_PAGES && <InlineAd className="mx-auto my-6 px-3 md:hidden" />}
      {keywordGuide && <keywordGuide.Guide />}
      {language === 'en' && !keywordGuide && (
        <section aria-labelledby="about-heading" className="border-t py-14">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 id="about-heading" className="text-2xl font-semibold tracking-tight">
              About the {localizedTool.name}
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-foreground/85">
              <RichText text={content.intro} />
            </p>
            {content.details?.map((detail) => (
              <div key={detail.heading} className="mt-8">
                <h3 className="text-lg font-semibold tracking-tight">{detail.heading}</h3>
                {detail.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="mt-3 text-pretty leading-relaxed text-foreground/85">
                    <RichText text={paragraph} />
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {content.steps.length > 0 && !keywordGuide && (
        <section aria-labelledby="how-heading" className="border-y bg-muted/40 py-14">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 id="how-heading" className="text-2xl font-semibold tracking-tight">
                {howToUseHeading}
              </h2>
              <ol className="mt-6 flex flex-col gap-4">
                {content.steps.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="flex size-7 shrink-0 items-center justify-center rounded-full border bg-background font-mono text-xs"
                    >
                      {index + 1}
                    </span>
                    <p className="pt-0.5 leading-relaxed text-foreground/85"><RichText text={step} /></p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{t('commonUses', 'Common uses')}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {content.useCases.map((use) => (
                  <li key={use.title} className="rounded-xl border bg-card p-4">
                    <h3 className="font-medium">{use.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{use.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}


      {content.faqs.length > 0 && (
        <section aria-labelledby="faq-heading" className="py-14">
          <div className={keywordGuide ? 'mx-auto max-w-6xl px-4 sm:px-6' : 'mx-auto max-w-3xl px-4 sm:px-6'}>
            <h2 id="faq-heading" className="mb-6 text-2xl font-semibold tracking-tight">
              {t('faqTitle', 'Frequently Asked Questions')}
            </h2>
            <div className={keywordGuide ? 'max-w-3xl' : undefined}>
              <FaqList faqs={content.faqs} />
            </div>
          </div>
        </section>
      )}
      {glance?.sources && <ToolSources sources={glance.sources} />}
      {learnMore.length > 0 && (
        <section aria-labelledby="learn-heading" className="py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p id="learn-heading" className="text-2xl font-semibold tracking-tight">
              {articleText.learnHeading.replace('{tool}', localizedTool.name)}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {learnMore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex h-full flex-col gap-1.5 rounded-xl border bg-card p-4 transition-colors hover:border-foreground/25"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {item.kind === 'guide' ? articleText.kindGuide : item.kind === 'problem' ? articleText.kindProblem : t('glossary', 'Glossary')}
                    </span>
                    <span className="font-medium">{item.title}</span>
                    <span className="text-sm leading-relaxed text-muted-foreground">{item.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
