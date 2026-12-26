interface SpecimenVisualProps {
  title: string;
  compact?: boolean;
  subtitle?: string;
}

export function SpecimenVisual({
  title,
  compact = false,
  subtitle = 'github.com/saumy-chaurasia',
}: SpecimenVisualProps) {
  return (
    <div
      className={`relative w-full h-full bg-zinc-100 dark:bg-[#16161A] overflow-hidden flex flex-col justify-between ${
        compact ? 'p-6' : 'p-8 md:p-10'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 surface-grid opacity-80"
      />

      <div className="relative flex items-center justify-between text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
        <span>Repository</span>
        <span>Java · Python · TS</span>
      </div>

      <div className="relative my-auto py-4">
        <div
          className={`font-display font-bold tracking-[-0.04em] text-[#09090B] dark:text-[#F4F4F5] leading-[0.95] ${
            compact ? 'text-5xl' : 'text-6xl md:text-7xl'
          }`}
        >
          {'{'}
          <span className="text-[#2563EB] dark:text-[#3B82F6]">/</span>
          {'}'}
        </div>
        <p className="mt-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">{subtitle}</p>
      </div>

      <div className="relative flex items-baseline justify-between gap-4 border-t border-zinc-200 dark:border-white/[0.08] pt-3">
        <span className="text-xs font-medium text-[#09090B] dark:text-[#F4F4F5] truncate">
          {title}
        </span>
        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
          Open source
        </span>
      </div>
    </div>
  );
}
