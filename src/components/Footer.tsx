import { navigateTo } from '../utils/router';

interface FooterProps {
  onOpenCookieSettings: () => void;
}

const FOOTER_LINKS = [
  { label: 'Calculator', path: '/' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Contact', path: '/contact' },
];

export function Footer({ onOpenCookieSettings }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F6F7F9]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display text-lg font-bold tracking-tight text-[#0F172A]"
            >
              Inherited IRA RMD Calculator
            </a>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5A6778]">
              Free client-side estimator for the 10-year rule, annual withdrawal amounts, Dec 31
              deadlines, and IRS Single Life Table (Table I) factors. Estimates only — verify
              current IRS rules (irs.gov / Pub. 590-B). Not tax or legal advice.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNav(e, link.path)}
                className="text-sm font-medium text-[#334155] whitespace-nowrap shrink-0 transition-colors hover:text-[#1B4375] hover:underline hover:underline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#5A6778] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Inherited IRA RMD Calculator. Independent free utility.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="text-xs font-medium text-[#334155] underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#1B4375]"
            >
              Cookie preferences
            </button>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:m.huzaifa1abid@gmail.com"
              className="text-xs font-medium text-[#334155] transition-colors hover:text-[#1B4375]"
            >
              m.huzaifa1abid@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
