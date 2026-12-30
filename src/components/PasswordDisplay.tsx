import { Check, Copy, Eye, EyeOff, RefreshCw } from 'lucide-react';

interface PasswordDisplayProps {
  password: string;
  isVisible: boolean;
  isCopied?: boolean;
  onToggleVisibility: () => void;
  onCopy: () => void;
  onRegenerate?: () => void;
  isCopyDisabled?: boolean;
  isRegenerateDisabled?: boolean;
}

export function PasswordDisplay({
  password,
  isVisible,
  isCopied = false,
  onToggleVisibility,
  onCopy,
  onRegenerate,
  isCopyDisabled = false,
  isRegenerateDisabled = false,
}: PasswordDisplayProps) {
  const maskedPassword = password.length > 0 ? '•'.repeat(password.length) : '';
  const hasPassword = password.length > 0;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-panel-surface bg-[#0A1326] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="min-w-0 flex-1">
        <label htmlFor="generated-password" className="sr-only">
          Generated password
        </label>
        <input
          id="generated-password"
          type="text"
          readOnly
          value={isVisible ? password : maskedPassword}
          placeholder="Click Generate to create a password"
          aria-live="polite"
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          className="w-full bg-transparent font-mono text-lg font-semibold tracking-wider text-white placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-400 focus:outline-none sm:text-xl"
        />
      </div>

      <div className="flex shrink-0 items-center justify-end gap-2">
        <button
          type="button"
          onClick={onToggleVisibility}
          disabled={!hasPassword}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          title={isVisible ? 'Hide password' : 'Show password'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-panel-surface bg-panel-surface/70 text-slate-200 transition-colors hover:border-accent-light/50 hover:bg-panel-surface hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isVisible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        {onRegenerate && (
          <button
            type="button"
            onClick={onRegenerate}
            disabled={isRegenerateDisabled}
            aria-label="Regenerate password"
            title="Regenerate password"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-panel-surface bg-panel-surface/70 text-slate-200 transition-colors hover:border-accent-light/50 hover:bg-panel-surface hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={onCopy}
          disabled={!hasPassword || isCopyDisabled}
          aria-label={isCopied ? 'Password copied' : 'Copy password to clipboard'}
          title={isCopied ? 'Copied!' : 'Copy password'}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-3.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isCopied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
