import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import {
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '../constants/passwordOptions';

interface PasswordLengthProps {
  length: number;
  onChange: (nextLength: number) => void;
  onValidationChange?: (error: string | null) => void;
}

const RANGE_ERROR_MESSAGE = `Enter a whole number between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH}.`;

export function PasswordLength({
  length,
  onChange,
  onValidationChange,
}: PasswordLengthProps) {
  const clampedLength = Math.min(
    MAX_PASSWORD_LENGTH,
    Math.max(MIN_PASSWORD_LENGTH, length),
  );
  const [draft, setDraft] = useState<string>(String(clampedLength));
  const [inputError, setInputError] = useState<string | null>(null);

  useEffect(() => {
    setDraft(String(clampedLength));
    setInputError(null);
    onValidationChange?.(null);
  }, [clampedLength, onValidationChange]);

  const fillPercent =
    ((clampedLength - MIN_PASSWORD_LENGTH) /
      (MAX_PASSWORD_LENGTH - MIN_PASSWORD_LENGTH)) *
    100;

  const handleSliderChange = (event: ChangeEvent<HTMLInputElement>) => {
    const parsed = Number.parseInt(event.target.value, 10);
    if (!Number.isNaN(parsed)) {
      const next = Math.min(
        MAX_PASSWORD_LENGTH,
        Math.max(MIN_PASSWORD_LENGTH, parsed),
      );
      setDraft(String(next));
      setInputError(null);
      onValidationChange?.(null);
      onChange(next);
    }
  };

  const handleNumberChange = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    setDraft(raw);

    if (raw.trim() === '') {
      setInputError(RANGE_ERROR_MESSAGE);
      onValidationChange?.(RANGE_ERROR_MESSAGE);
      return;
    }

    const parsed = Number(raw);
    if (
      !Number.isInteger(parsed) ||
      parsed < MIN_PASSWORD_LENGTH ||
      parsed > MAX_PASSWORD_LENGTH
    ) {
      setInputError(RANGE_ERROR_MESSAGE);
      onValidationChange?.(RANGE_ERROR_MESSAGE);
      return;
    }

    setInputError(null);
    onValidationChange?.(null);
    onChange(parsed);
  };

  const handleNumberBlur = () => {
    const parsed = Number(draft);
    if (draft.trim() === '' || !Number.isFinite(parsed)) {
      setDraft(String(clampedLength));
      setInputError(null);
      onValidationChange?.(null);
      return;
    }

    const next = Math.min(
      MAX_PASSWORD_LENGTH,
      Math.max(MIN_PASSWORD_LENGTH, Math.round(parsed)),
    );
    setDraft(String(next));
    setInputError(null);
    onValidationChange?.(null);
    if (next !== length) {
      onChange(next);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <label
            htmlFor="password-length-number"
            className="text-sm font-medium text-slate-100"
          >
            Password Length
          </label>
          <span className="rounded-full bg-panel-surface px-2.5 py-0.5 text-xs font-medium text-accent-light">
            {clampedLength} characters
          </span>
        </div>

        <input
          id="password-length-number"
          type="number"
          min={MIN_PASSWORD_LENGTH}
          max={MAX_PASSWORD_LENGTH}
          step={1}
          inputMode="numeric"
          value={draft}
          onChange={handleNumberChange}
          onBlur={handleNumberBlur}
          aria-label="Password length numeric input"
          aria-invalid={inputError !== null}
          aria-describedby={inputError ? 'password-length-error' : undefined}
          className={`h-9 w-20 rounded-xl border bg-[#0A1326] px-2.5 text-center font-mono text-sm font-semibold text-white transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light ${
            inputError
              ? 'border-rose-400 focus:border-rose-400'
              : 'border-panel-surface hover:border-accent-light/60 focus:border-primary'
          }`}
        />
      </div>

      <div className="flex items-center gap-3">
        <span className="w-5 text-xs font-medium text-slate-400">
          {MIN_PASSWORD_LENGTH}
        </span>
        <input
          id="password-length-slider"
          type="range"
          min={MIN_PASSWORD_LENGTH}
          max={MAX_PASSWORD_LENGTH}
          step={1}
          value={clampedLength}
          onChange={handleSliderChange}
          aria-label="Password length slider"
          className="length-slider w-full"
          style={{
            background: `linear-gradient(to right, #3478F6 0%, #3478F6 ${fillPercent}%, #243958 ${fillPercent}%, #243958 100%)`,
          }}
        />
        <span className="w-5 text-right text-xs font-medium text-slate-400">
          {MAX_PASSWORD_LENGTH}
        </span>
      </div>

      {inputError && (
        <p
          id="password-length-error"
          role="alert"
          className="text-xs text-rose-300"
        >
          {inputError}
        </p>
      )}
    </div>
  );
}
