interface AdPlaceholderProps {
  slotLabel: string;
  sizeHint: string;
  variant?: 'leaderboard' | 'infeed' | 'article';
}

export function AdPlaceholder({
  slotLabel,
  sizeHint,
  variant = 'leaderboard',
}: AdPlaceholderProps) {
  const heightClass =
    variant === 'leaderboard'
      ? 'min-h-[96px]'
      : variant === 'infeed'
        ? 'min-h-[112px]'
        : 'min-h-[120px]';

  return (
    <aside
      aria-label={`Reserved advertisement slot: ${slotLabel}`}
      className={`flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F6F7F9] px-4 py-5 text-center ${heightClass}`}
    >
      <span className="font-mono text-[11px] font-medium tracking-wide text-[#5A6778]">
        Advertisement · Reserved Slot
      </span>
      <p className="mt-1 text-xs text-[#5A6778]">
        {slotLabel} ({sizeHint}) — No publisher ID or ad script loaded
      </p>
    </aside>
  );
}
