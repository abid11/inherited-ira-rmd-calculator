/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { getArticleBySlug } from './data/blog';
import { navigateTo, usePathname } from './utils/router';
import { SITE_NAME, SITE_URL, applyRouteSeo } from './utils/seo';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import {
  ConsentValue,
  CookieBanner,
  readCookieConsent,
  saveCookieConsent,
} from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const pathname = usePathname();
  const [consentValue, setConsentValue] = useState<ConsentValue>(() => readCookieConsent());
  const [bannerOpen, setBannerOpen] = useState<boolean>(() => readCookieConsent() === null);

  const handleConsentDecision = (choice: 'accepted' | 'declined') => {
    saveCookieConsent(choice);
    setConsentValue(choice);
    setBannerOpen(false);
  };

  useEffect(() => {
    if (pathname === '/') {
      applyRouteSeo({
        title: 'Inherited IRA RMD Calculator — 10-Year Rule & Yearly Amount',
        description:
          'Free Inherited IRA RMD Calculator using IRS Single Life Table (Table I) and TD 10001 10-year rule guidance. Estimate yearly RMDs, Dec 31 deadlines, final payout dates, and schedules.',
        path: '/',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'All',
          description:
            'Estimate yearly Inherited IRA Required Minimum Distributions, 10-year rule deadlines, Eligible Designated Beneficiary rules, and IRS Single Life Table factors.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
      });
    } else if (pathname === '/blog') {
      applyRouteSeo({
        title: 'Inherited IRA Guides & Blog — Inherited IRA RMD Calculator',
        description:
          'Ten in-depth plain-language guides covering the Inherited IRA 10-year rule, died before vs. after RBD, IRS Single Life Table factors, EDB categories, and Form 5329 penalties.',
        path: '/blog',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Inherited IRA Guides',
          url: `${SITE_URL}/blog`,
          description:
            'Educational articles on Inherited IRA RMDs, IRS Table I factors, and 10-year rule deadlines.',
        },
      });
    } else if (pathname.startsWith('/blog/')) {
      const slug = pathname.slice('/blog/'.length);
      const article = getArticleBySlug(slug);
      if (article) {
        applyRouteSeo({
          title: `${article.title} — ${SITE_NAME}`,
          description: article.excerpt,
          path: `/blog/${article.slug}`,
          type: 'article',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.excerpt,
            datePublished: article.date,
            mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
            publisher: {
              '@type': 'Organization',
              name: SITE_NAME,
              url: `${SITE_URL}/`,
            },
          },
        });
      } else {
        applyRouteSeo({
          title: `Article Not Found — ${SITE_NAME}`,
          description: 'Browse all ten Inherited IRA RMD guides.',
          path: pathname,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Article Not Found',
            url: `${SITE_URL}${pathname}`,
          },
        });
      }
    } else if (pathname === '/about') {
      applyRouteSeo({
        title: `About — ${SITE_NAME}`,
        description:
          'Learn how the Inherited IRA RMD Calculator implements IRS Publication 590-B Table I and final SECURE Act TD 10001 regulations directly in your browser.',
        path: '/about',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `About ${SITE_NAME}`,
          url: `${SITE_URL}/about`,
        },
      });
    } else if (pathname === '/privacy') {
      applyRouteSeo({
        title: `Privacy Policy — ${SITE_NAME}`,
        description:
          'Privacy policy covering browser-only Inherited IRA RMD calculations, localStorage cookie preferences, and reserved AdSense-ready placeholders.',
        path: '/privacy',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Privacy Policy',
          url: `${SITE_URL}/privacy`,
        },
      });
    } else if (pathname === '/contact') {
      applyRouteSeo({
        title: `Contact — ${SITE_NAME}`,
        description:
          'Send feedback, corrections, or guide requests for the Inherited IRA RMD Calculator directly via email.',
        path: '/contact',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact',
          url: `${SITE_URL}/contact`,
        },
      });
    } else {
      applyRouteSeo({
        title: `Page Not Found — ${SITE_NAME}`,
        description: 'Return to the Inherited IRA RMD Calculator.',
        path: pathname,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Page Not Found',
          url: `${SITE_URL}${pathname}`,
        },
      });
    }
  }, [pathname]);

  const renderPage = () => {
    if (pathname === '/') return <HomePage />;
    if (pathname === '/blog') return <BlogPage />;
    if (pathname.startsWith('/blog/')) {
      return <BlogPostPage slug={pathname.slice('/blog/'.length)} />;
    }
    if (pathname === '/about') return <AboutPage />;
    if (pathname === '/privacy') {
      return (
        <PrivacyPage
          consentValue={consentValue}
          onUpdateConsent={handleConsentDecision}
        />
      );
    }
    if (pathname === '/contact') return <ContactPage />;

    return (
      <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-[#0F172A]">Page not found</h1>
        <p className="mt-3 text-base text-[#334155]">
          The page you requested does not exist. Return to the Inherited IRA RMD Calculator or
          browse our ten guides.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="rounded-lg bg-[#1B4375] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14335A]"
          >
            Go to calculator
          </button>
          <button
            type="button"
            onClick={() => navigateTo('/blog')}
            className="rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#F6F7F9]"
          >
            Browse blog
          </button>
        </div>
      </section>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1B4375] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header currentPath={pathname} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer onOpenCookieSettings={() => setBannerOpen(true)} />

      <CookieBanner visible={bannerOpen} onDecision={handleConsentDecision} />
    </div>
  );
}
