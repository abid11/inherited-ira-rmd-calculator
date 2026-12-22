import { useEffect, useState } from 'react';

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;
}

export function navigateTo(path: string, options?: { hash?: string; replace?: boolean }) {
  const target = options?.hash ? `${path}#${options.hash}` : path;
  if (options?.replace) {
    window.history.replaceState({}, '', target);
  } else {
    window.history.pushState({}, '', target);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));

  if (options?.hash) {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(options.hash!);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function usePathname(): string {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );

  useEffect(() => {
    const handleChange = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handleChange);
    return () => window.removeEventListener('popstate', handleChange);
  }, []);

  return pathname;
}
