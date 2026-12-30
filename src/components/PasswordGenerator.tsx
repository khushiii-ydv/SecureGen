import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Info, RotateCcw, Sparkles } from 'lucide-react';
import { usePasswordGenerator } from '../hooks/usePasswordGenerator';
import { evaluatePasswordStrength } from '../utils/passwordStrength';
import { copyToClipboard, isClipboardSupported } from '../utils/clipboard';
import { PasswordDisplay } from './PasswordDisplay';
import { StrengthIndicator } from './StrengthIndicator';
import { PasswordLength } from './PasswordLength';
import { CharacterOptions } from './CharacterOptions';
import { Toast } from './Toast';
import type { ToastMessage, ToastVariant } from './Toast';

const COPY_FEEDBACK_MS = 2000;
const TOAST_DURATION_MS = 3000;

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

  const [isCopied, setIsCopied] = useState(false);
  const [lengthError, setLengthError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const clipboardAvailable = isClipboardSupported();

  const copyTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const toastIdRef = useRef(0);

  const strength = useMemo(
    () => evaluatePasswordStrength(password),
    [password],
  );

  const clearCopyTimer = useCallback(() => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, []);

  const clearToastTimer = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearCopyTimer();
      clearToastTimer();
    };
  }, [clearCopyTimer, clearToastTimer]);

  const showToast = useCallback(
    (message: string, variant: ToastVariant) => {
      clearToastTimer();
      toastIdRef.current += 1;
      setToast({ id: toastIdRef.current, message, variant });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, TOAST_DURATION_MS);
    },
    [clearToastTimer],
  );

  const dismissToast = useCallback(() => {
    clearToastTimer();
    setToast(null);
  }, [clearToastTimer]);

  const resetCopiedState = useCallback(() => {
    clearCopyTimer();
    setIsCopied(false);
  }, [clearCopyTimer]);

  const handleGenerate = () => {
    setNotice(null);
    if (lengthError) {
      showToast(lengthError, 'error');
      return;
    }
    resetCopiedState();
    generate();
  };

  const handleCopy = async () => {
    const result = await copyToClipboard(password);

    if (result.ok) {
      clearCopyTimer();
      setIsCopied(true);
      showToast('Copied!', 'success');
      copyTimerRef.current = window.setTimeout(() => {
        setIsCopied(false);
        copyTimerRef.current = null;
      }, COPY_FEEDBACK_MS);
    } else {
      resetCopiedState();
      showToast(
        result.error ?? 'Unable to copy password to clipboard.',
        'error',
      );
    }
  };

  const handleReset = () => {
    reset();
    resetCopiedState();
    setLengthError(null);
    setNotice(
      'Settings reset to default (12 characters, all categories enabled).',
    );
  };

  const activeError = error ?? lengthError;

  return (
    <section
      aria-label="Password generator"
      className="mx-auto w-full max-w-2xl px-4 pb-6 sm:px-6"
    >
      <div className="space-y-6 rounded-[20px] border border-panel-surface bg-panel-dark p-5 text-white shadow-xl sm:p-8">
        <PasswordDisplay
          password={password}
          isVisible={isVisible}
          isCopied={isCopied}
          onToggleVisibility={toggleVisibility}
          onCopy={() => {
            void handleCopy();
          }}
          onRegenerate={handleGenerate}
          isCopyDisabled={!password}
          isRegenerateDisabled={!cryptoAvailable}
        />

        <div className="space-y-1.5">
          <StrengthIndicator strength={strength} />
          <p className="px-1 text-[11px] text-slate-400">
            Strength is an estimate based on length, character variety, and
            uniqueness — not a formal security audit.
          </p>
        </div>

        <div className="h-px bg-panel-surface/80" aria-hidden="true" />

        <PasswordLength
          length={length}
          onChange={(nextLength) => {
            setLength(nextLength);
            setNotice(null);
          }}
          onValidationChange={setLengthError}
        />

        <CharacterOptions
          options={options}
          onToggle={(key) => {
            toggleOption(key);
            setNotice(null);
          }}
        />

        {activeError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-2.5 text-xs leading-relaxed text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{activeError}</span>
          </div>
        )}

        {!activeError && !clipboardAvailable && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-amber-300/35 bg-amber-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Clipboard API is unavailable in this browser or context. You can
              still generate and manually select your password to copy it.
            </span>
          </div>
        )}

        {!activeError && notice && (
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
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Generate Password
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-panel-surface bg-panel-surface/60 px-5 text-sm font-medium text-slate-100 transition-all hover:border-accent-light/50 hover:bg-panel-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light active:scale-[0.99]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset Settings
          </button>
        </div>
      </div>

      <Toast toast={toast} onDismiss={dismissToast} />
    </section>
  );
}
