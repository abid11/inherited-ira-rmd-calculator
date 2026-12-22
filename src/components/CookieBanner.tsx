import { navigateTo } from '../utils/router';

export type ConsentValue = 'accepted' | 'declined' | null;

export const COOKIE_CONSENT_KEY = 'iirm_cookie_consent';

export function readCookieConsent(): ConsentValue {
  try {
    const val = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (val === 'accepted' || val === 'declined') return val;
    return null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(value: 'accepted' | 'declined'): void {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Ignore storage access errors gracefully
  }
}

interface CookieBannerProps {
  visible: boolean;
  onDecision: (choice: 'accepted' | 'declined') => void;
}

export function CookieBanner({ visible, onDecision }: CookieBannerProps) {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E2E8F0] bg-white/98 px-4 py-3.5 shadow-[0_-4px_24px_rgba(15,23,42,0.08)] backdrop-blur-sm sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[#334155] sm:text-sm">
          We store your choice locally to remember cookie consent preferences. All RMD calculations
          run strictly in your browser, and no advertising scripts are active.{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/privacy');
            }}
            className="font-medium text-[#1B4375] underline underline-offset-2 hover:text-[#14335A]"
          >
            Privacy Policy
          </a>
        </p>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => onDecision('declined')}
            className="min-h-10 flex-1 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap transition-colors hover:bg-[#F6F7F9] sm:flex-none sm:text-sm"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onDecision('accepted')}
            className="min-h-10 flex-1 rounded-lg bg-[#1B4375] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#14335A] sm:flex-none sm:text-sm"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
