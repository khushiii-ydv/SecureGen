import type { StrengthLevel, StrengthResult } from '../types/password';

interface StrengthIndicatorProps {
  strength: StrengthResult | null;
}

const LEVEL_STYLES: Record<
  StrengthLevel,
  { barClass: string; textClass: string }
> = {
  Weak: { barClass: 'bg-rose-500', textClass: 'text-rose-400' },
  Medium: { barClass: 'bg-amber-400', textClass: 'text-amber-300' },
  Strong: { barClass: 'bg-primary', textClass: 'text-accent-light' },
  'Very Strong': { barClass: 'bg-emerald-400', textClass: 'text-emerald-300' },
};

const SEGMENTS = [1, 2, 3, 4] as const;

export function StrengthIndicator({ strength }: StrengthIndicatorProps) {
  const activeStyle = strength ? LEVEL_STYLES[strength.level] : null;

  return (
    <div
      className="flex flex-col gap-2.5 rounded-xl border border-panel-surface/80 bg-panel-surface/35 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
      role="status"
      aria-live="polite"
      aria-label={
        strength
          ? `Estimated password strength: ${strength.level}`
          : 'Password strength unavailable'
      }
      title="Heuristic estimate based on length, character categories, and diversity — not a formal security audit."
    >
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="text-xs font-medium tracking-wider text-slate-300 uppercase">
          Est. Strength
        </span>
        <span
          className={`text-sm font-semibold ${
            activeStyle ? activeStyle.textClass : 'text-slate-400'
          }`}
        >
          {strength ? strength.level : '—'}
        </span>
      </div>

      <div className="grid w-full grid-cols-4 gap-2 sm:w-44" aria-hidden="true">
        {SEGMENTS.map((segment) => {
          const isFilled = strength !== null && segment <= strength.score;
          return (
            <span
              key={segment}
              className={`h-2 rounded-full transition-colors duration-200 ${
                isFilled && activeStyle ? activeStyle.barClass : 'bg-panel-surface'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
