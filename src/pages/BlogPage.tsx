import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { BLOG_ARTICLES, BLOG_CATEGORIES, BlogCategory } from '../data/blog';
import { navigateTo } from '../utils/router';
import { AdPlaceholder } from '../components/AdPlaceholder';

const BLOG_BANNER_SRC = '/src/assets/images/estate_planning_desk_1797950657073.jpg';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [query, setQuery] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const categoryOk =
        selectedCategory === 'All' || article.category === selectedCategory;
      const queryOk =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return categoryOk && queryOk;
    });
  }, [selectedCategory, query]);

  const handleReadArticle = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    navigateTo(`/blog/${slug}`);
  };

  return (
    <div className="bg-white">
      <section className="border-b border-[#E2E8F0] bg-[#F6F7F9] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#1B4375]">Inherited IRA Guides</p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A]">
                Clear guidance on the 10-year rule, RMDs, and IRS deadlines.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#334155]">
                Ten original, plain-language articles explaining Inherited Traditional and Roth IRA
                rules, Single Life Table factors, Eligible Designated Beneficiaries, and tax
                planning strategies.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#EDF0F5]">
                {!imgFailed ? (
                  <img
                    src={BLOG_BANNER_SRC}
                    alt="Clean estate planning desk with white binder and navy folder in daylight"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#EDF0F5] p-6 text-center text-[#1B4375]">
                    <BookOpen className="h-8 w-8" aria-hidden="true" />
                    <span className="mt-2 text-sm font-medium">10 Inherited IRA Guides</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-[#E2E8F0] pb-6 md:flex-row md:items-center md:justify-between">
            <div
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F6F7F9] p-1"
              role="group"
              aria-label="Filter articles by category"
            >
              {BLOG_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#5A6778] hover:text-[#0F172A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6778]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 10 guides..."
                aria-label="Search blog articles"
                className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#5A6778] focus:border-[#1B4375] focus:outline-none"
              />
            </div>
          </div>

          <p className="mt-5 text-xs text-[#5A6778]">
            Showing {filteredArticles.length} of {BLOG_ARTICLES.length} articles
          </p>

          {filteredArticles.length === 0 ? (
            <div className="mt-8 rounded-xl border border-[#E2E8F0] bg-[#F6F7F9] p-10 text-center">
              <p className="text-sm text-[#334155]">No guides match your current search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#EEF3F9] hover:text-[#1B4375]"
              >
                Show all 10 guides
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-12">
              <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
                {filteredArticles.slice(0, 4).map((article) => (
                  <article
                    key={article.slug}
                    className="flex flex-col justify-between border-t border-[#E2E8F0] pt-5"
                  >
                    <div>
                      <p className="text-xs text-[#5A6778]">
                        <span>{article.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{article.date}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{article.readingTime}</span>
                      </p>
                      <h2 className="mt-2.5 text-xl font-semibold leading-snug text-[#0F172A]">
                        <a
                          href={`/blog/${article.slug}`}
                          onClick={(e) => handleReadArticle(e, article.slug)}
                          className="transition-colors hover:text-[#1B4375]"
                        >
                          {article.title}
                        </a>
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                        {article.excerpt}
                      </p>
                    </div>
                    <a
                      href={`/blog/${article.slug}`}
                      onClick={(e) => handleReadArticle(e, article.slug)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4375] hover:underline hover:underline-offset-4"
                    >
                      Read guide
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>

              {filteredArticles.length > 4 && (
                <>
                  <AdPlaceholder
                    slotLabel="Blog Directory In-Feed"
                    sizeHint="Responsive Native / 728×90"
                    variant="infeed"
                  />

                  <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
                    {filteredArticles.slice(4).map((article) => (
                      <article
                        key={article.slug}
                        className="flex flex-col justify-between border-t border-[#E2E8F0] pt-5"
                      >
                        <div>
                          <p className="text-xs text-[#5A6778]">
                            <span>{article.category}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{article.date}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{article.readingTime}</span>
                          </p>
                          <h2 className="mt-2.5 text-xl font-semibold leading-snug text-[#0F172A]">
                            <a
                              href={`/blog/${article.slug}`}
                              onClick={(e) => handleReadArticle(e, article.slug)}
                              className="transition-colors hover:text-[#1B4375]"
                            >
                              {article.title}
                            </a>
                          </h2>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                            {article.excerpt}
                          </p>
                        </div>
                        <a
                          href={`/blog/${article.slug}`}
                          onClick={(e) => handleReadArticle(e, article.slug)}
                          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4375] hover:underline hover:underline-offset-4"
                        >
                          Read guide
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
