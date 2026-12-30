import { Check } from 'lucide-react';
import { CHARACTER_OPTIONS } from '../constants/passwordOptions';
import type {
  CharacterOptionKey,
  CharacterOptionsState,
} from '../types/password';

interface CharacterOptionsProps {
  options: CharacterOptionsState;
  onToggle: (key: CharacterOptionKey) => void;
}

export function CharacterOptions({ options, onToggle }: CharacterOptionsProps) {
  const hasSelection = Object.values(options).some(Boolean);

  return (
    <fieldset
      className="space-y-3"
      aria-invalid={!hasSelection}
      aria-describedby={!hasSelection ? 'character-options-error' : undefined}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <legend className="text-sm font-medium text-slate-100">
          Character Categories
        </legend>
        {!hasSelection && (
          <span
            id="character-options-error"
            role="alert"
            className="text-xs font-medium text-rose-300"
          >
            Select at least one category
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {CHARACTER_OPTIONS.map(({ key, label, sample }) => {
          const isChecked = options[key];
          const inputId = `option-${key}`;

          return (
            <label
              key={key}
              htmlFor={inputId}
              className={`group flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition-all select-none ${
                isChecked
                  ? 'border-primary/70 bg-panel-surface/65 text-white'
                  : 'border-panel-surface bg-[#0A1326]/70 text-slate-300 hover:border-slate-500/70'
              }`}
            >
              <input
                id={inputId}
                type="checkbox"
                checked={isChecked}
                onChange={() => onToggle(key)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-light ${
                  isChecked
                    ? 'border-primary bg-primary text-white'
                    : 'border-slate-500 bg-transparent text-transparent group-hover:border-slate-400'
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[3]" />
              </span>

              <span className="flex min-w-0 flex-col">
                <span className="text-sm font-medium text-white">{label}</span>
                <span className="truncate font-mono text-xs text-slate-300">
                  {sample}
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
