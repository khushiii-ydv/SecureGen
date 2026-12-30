import { useState } from 'react';
import { Info, RotateCcw, Sparkles } from 'lucide-react';
import {
  DEFAULT_CHARACTER_OPTIONS,
  DEFAULT_PASSWORD_LENGTH,
} from '../constants/passwordOptions';
import type {
  CharacterOptionKey,
  CharacterOptionsState,
  StrengthResult,
} from '../types/password';
import { PasswordDisplay } from './PasswordDisplay';
import { StrengthIndicator } from './StrengthIndicator';
import { PasswordLength } from './PasswordLength';
import { CharacterOptions } from './CharacterOptions';

const PLACEHOLDER_PASSWORD = 'A9#kL2!mP4$x';
const PLACEHOLDER_STRENGTH: StrengthResult = {
  level: 'Strong',
  score: 3,
};

export function PasswordGenerator() {
  const [length, setLength] = useState<number>(DEFAULT_PASSWORD_LENGTH);
  const [options, setOptions] = useState<CharacterOptionsState>({
    ...DEFAULT_CHARACTER_OPTIONS,
  });
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [notice, setNotice] = useState<string | null>(null);

  const hasSelectedOption = Object.values(options).some(Boolean);

  const handleToggleOption = (key: CharacterOptionKey) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setNotice(null);
  };

  const handleGenerate = () => {
    if (!hasSelectedOption) {
      setNotice('Select at least one character category to generate a password.');
      return;
    }
    setNotice(
      'Preview UI only — Web Crypto password generation will be connected in Phase 4.',
    );
  };

  const handleCopy = () => {
    setNotice(
      'Preview UI only — Clipboard copy and toast feedback will be connected in Phase 5.',
    );
  };

  const handleReset = () => {
    setLength(DEFAULT_PASSWORD_LENGTH);
    setOptions({ ...DEFAULT_CHARACTER_OPTIONS });
    setIsVisible(true);
    setNotice('Settings reset to default (12 characters, all categories enabled).');
  };

  return (
    <section
      aria-label="Password generator"
      className="mx-auto w-full max-w-2xl px-4 pb-6 sm:px-6"
    >
      <div className="space-y-6 rounded-[20px] border border-panel-surface bg-panel-dark p-5 text-white shadow-xl sm:p-8">
        <PasswordDisplay
          password={PLACEHOLDER_PASSWORD}
          isVisible={isVisible}
          onToggleVisibility={() => setIsVisible((visible) => !visible)}
          onCopy={handleCopy}
          onRegenerate={handleGenerate}
        />

        <StrengthIndicator strength={PLACEHOLDER_STRENGTH} />

        <div className="h-px bg-panel-surface/80" aria-hidden="true" />

        <PasswordLength
          length={length}
          onChange={(nextLength) => {
            setLength(nextLength);
            setNotice(null);
          }}
        />

        <CharacterOptions options={options} onToggle={handleToggleOption} />

        {notice && (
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
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover"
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
