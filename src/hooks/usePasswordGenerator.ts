import { useCallback, useState } from 'react';
import {
  DEFAULT_CHARACTER_OPTIONS,
  DEFAULT_PASSWORD_LENGTH,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '../constants/passwordOptions';
import type {
  CharacterOptionKey,
  CharacterOptionsState,
} from '../types/password';
import { generatePassword, isCryptoSupported } from '../utils/passwordGenerator';

interface InitialGenerationResult {
  password: string;
  error: string | null;
}

function createInitialPassword(): InitialGenerationResult {
  if (!isCryptoSupported()) {
    return {
      password: '',
      error:
        'Your browser does not support the Web Crypto API required for secure password generation.',
    };
  }

  try {
    return {
      password: generatePassword(
        DEFAULT_PASSWORD_LENGTH,
        DEFAULT_CHARACTER_OPTIONS,
      ),
      error: null,
    };
  } catch (err) {
    return {
      password: '',
      error:
        err instanceof Error
          ? err.message
          : 'Unable to generate a secure password.',
    };
  }
}

export function usePasswordGenerator() {
  const [initialResult] = useState<InitialGenerationResult>(
    createInitialPassword,
  );
  const [length, setLengthState] = useState<number>(DEFAULT_PASSWORD_LENGTH);
  const [options, setOptions] = useState<CharacterOptionsState>({
    ...DEFAULT_CHARACTER_OPTIONS,
  });
  const [password, setPassword] = useState<string>(initialResult.password);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(initialResult.error);

  const hasSelectedOption = Object.values(options).some(Boolean);
  const cryptoAvailable = isCryptoSupported();

  const setLength = useCallback((nextLength: number) => {
    if (!Number.isFinite(nextLength)) {
      return;
    }

    const clamped = Math.min(
      MAX_PASSWORD_LENGTH,
      Math.max(MIN_PASSWORD_LENGTH, Math.round(nextLength)),
    );
    setLengthState(clamped);
    setError(null);
  }, []);

  const toggleOption = useCallback((key: CharacterOptionKey) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setError(null);
  }, []);

  const generate = useCallback(() => {
    try {
      const nextPassword = generatePassword(length, options);
      setPassword(nextPassword);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to generate a secure password.',
      );
    }
  }, [length, options]);

  const toggleVisibility = useCallback(() => {
    setIsVisible((visible) => !visible);
  }, []);

  const reset = useCallback(() => {
    const defaultOptions = { ...DEFAULT_CHARACTER_OPTIONS };
    setLengthState(DEFAULT_PASSWORD_LENGTH);
    setOptions(defaultOptions);
    setIsVisible(true);

    try {
      setPassword(generatePassword(DEFAULT_PASSWORD_LENGTH, defaultOptions));
      setError(null);
    } catch (err) {
      setPassword('');
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to generate a secure password.',
      );
    }
  }, []);

  return {
    length,
    options,
    password,
    isVisible,
    error,
    hasSelectedOption,
    cryptoAvailable,
    setLength,
    toggleOption,
    generate,
    toggleVisibility,
    reset,
  };
}
