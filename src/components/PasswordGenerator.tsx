import { useState } from 'react';
import { AlertCircle, Info, RotateCcw, Sparkles } from 'lucide-react';
import type { StrengthResult } from '../types/password';
import { usePasswordGenerator } from '../hooks/usePasswordGenerator';
import { PasswordDisplay } from './PasswordDisplay';
import { StrengthIndicator } from './StrengthIndicator';
import { PasswordLength } from './PasswordLength';
import { CharacterOptions } from './CharacterOptions';

const PLACEHOLDER_STRENGTH: StrengthResult = {
  level: 'Strong',
  score: 3,
};

export function PasswordGenerator() {
  const {
    length,
    options,
    password,
    isVisible,
    error,
    cryptoAvailable,
    setLength,
    toggleOption,
    generate,
    toggleVisibility,
    reset,
  } = usePasswordGenerator();
  const [notice, setNotice] = useState<string | null>(null);

  const handleGenerate = () => {
    setNotice(null);
    generate();
  };

  const handleCopy = () => {
    setNotice(
      'Clipboard copy and toast feedback will be connected in Phase 5.',
    );
  };

  const handleReset = () => {
    reset();
    setNotice(
      'Settings reset to default (12 characters, all categories enabled).',
    );
  };

  return (
    <section
      aria-label="Password generator"
      className="mx-auto w-full max-w-2xl px-4 pb-6 sm:px-6"
    >
      <div className="space-y-6 rounded-[20px] border border-panel-surface bg-panel-dark p-5 text-white shadow-xl sm:p-8">
        <PasswordDisplay
          password={password}
          isVisible={isVisible}
          onToggleVisibility={toggleVisibility}
          onCopy={handleCopy}
          onRegenerate={handleGenerate}
          isRegenerateDisabled={!cryptoAvailable}
        />

        <StrengthIndicator strength={password ? PLACEHOLDER_STRENGTH : null} />

        <div className="h-px bg-panel-surface/80" aria-hidden="true" />

        <PasswordLength
          length={length}
          onChange={(nextLength) => {
            setLength(nextLength);
            setNotice(null);
          }}
        />

        <CharacterOptions
          options={options}
          onToggle={(key) => {
            toggleOption(key);
            setNotice(null);
          }}
        />

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-2.5 text-xs leading-relaxed text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {!error && notice && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-2.5 rounded-xl border border-accent-light/30 bg-panel-surface/50 px-3.5 py-2.5 text-xs leading-relaxed text-accent-light"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{notice}</span>
          </div>
        )}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={!cryptoAvailable}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Generate Password
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-panel-surface bg-panel-surface/60 px-5 text-sm font-medium text-slate-100 transition-colors hover:border-accent-light/50 hover:bg-panel-surface"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset Settings
          </button>
        </div>
      </div>
    </section>
  );
}
