import type { ChangeEvent } from 'react';
import {
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '../constants/passwordOptions';

interface PasswordLengthProps {
  length: number;
  onChange: (nextLength: number) => void;
}

export function PasswordLength({ length, onChange }: PasswordLengthProps) {
  const clampedLength = Math.min(
    MAX_PASSWORD_LENGTH,
    Math.max(MIN_PASSWORD_LENGTH, length),
  );
  const fillPercent =
    ((clampedLength - MIN_PASSWORD_LENGTH) /
      (MAX_PASSWORD_LENGTH - MIN_PASSWORD_LENGTH)) *
    100;

  const handleSliderChange = (event: ChangeEvent<HTMLInputElement>) => {
    const parsed = Number.parseInt(event.target.value, 10);
    if (!Number.isNaN(parsed)) {
      onChange(
        Math.min(MAX_PASSWORD_LENGTH, Math.max(MIN_PASSWORD_LENGTH, parsed)),
      );
    }
  };

  const handleNumberChange = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    if (raw === '') {
      onChange(MIN_PASSWORD_LENGTH);
      return;
    }

    const parsed = Number.parseInt(raw, 10);
    if (Number.isNaN(parsed)) {
      return;
    }

    onChange(
      Math.min(MAX_PASSWORD_LENGTH, Math.max(MIN_PASSWORD_LENGTH, parsed)),
    );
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
          value={clampedLength}
          onChange={handleNumberChange}
          aria-label="Password length numeric input"
          className="h-9 w-20 rounded-xl border border-panel-surface bg-[#0A1326] px-2.5 text-center font-mono text-sm font-semibold text-white transition-colors hover:border-accent-light/60 focus:border-primary focus:outline-none"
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
    </div>
  );
}
