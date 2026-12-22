import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getArticleBySlug, getRelatedArticles } from '../data/blog';
import { navigateTo } from '../utils/router';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface BlogPostPageProps {
  slug: string;
}

export function BlogPostPage({ slug }: BlogPostPageProps) {
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-[#0F172A]">Article not found</h1>
        <p className="mt-3 text-base text-[#334155]">
          The guide you requested could not be found. Browse all ten Inherited IRA guides instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigateTo('/blog')}
            className="rounded-lg bg-[#1B4375] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14335A]"
          >
            Back to blog
          </button>
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#F6F7F9]"
          >
            Open calculator
          </button>
        </div>
      </section>
    );
  }

  const related = getRelatedArticles(article);

  return (
    <article className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/blog');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5A6778] transition-colors hover:text-[#1B4375]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Inherited IRA guides
        </a>

        <header className="mt-6 border-b border-[#E2E8F0] pb-8">
          <p className="text-xs font-medium text-[#5A6778]">
            <span className="text-[#1B4375]">{article.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.date}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.readingTime}</span>
          </p>
          <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight text-[#0F172A]">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-lg">
            {article.excerpt}
          </p>
        </header>

        <DisclaimerBanner compact className="mt-8" />

        <div className="mt-10 space-y-10">
          {article.sections.map((section, idx) => (
            <div key={section.heading} className="space-y-4">
              <h2 className="font-display text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-base leading-[1.75] text-[#1E293B]">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="ml-5 list-disc space-y-2.5 text-base leading-relaxed text-[#1E293B]">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {idx === 1 && (
                <div className="pt-4">
                  <AdPlaceholder
                    slotLabel="In-Article Reading Slot"
                    sizeHint="Responsive Rectangle / Leaderboard"
                    variant="article"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 rounded-xl border border-[#E2E8F0] bg-[#F6F7F9] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#0F172A]">
              Run your own 10-year Inherited IRA schedule
            </h2>
            <p className="mt-1 text-sm text-[#5A6778]">
              Use IRS Table I factors with before/after RBD rules and EDB categories.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('/', { hash: 'calculator' })}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#1B4375] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#14335A]"
          >
            Open calculator
          </button>
        </div>

        <section className="mt-14 border-t border-[#E2E8F0] pt-10" aria-labelledby="related-heading">
          <h2 id="related-heading" className="font-display text-xl font-bold text-[#0F172A]">
            Related guides
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((item) => (
              <div key={item.slug} className="border-t border-[#E2E8F0] pt-4">
                <p className="text-xs text-[#5A6778]">
                  {item.category} · {item.readingTime}
                </p>
                <h3 className="mt-2 text-base font-semibold leading-snug text-[#0F172A]">
                  <a
                    href={`/blog/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/blog/${item.slug}`);
                    }}
                    className="transition-colors hover:text-[#1B4375]"
                  >
                    {item.title}
                  </a>
                </h3>
                <a
                  href={`/blog/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/blog/${item.slug}`);
                  }}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1B4375] hover:underline"
                >
                  Read
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
