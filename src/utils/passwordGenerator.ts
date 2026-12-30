import {
  CHARACTER_POOLS,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '../constants/passwordOptions';
import type {
  CharacterOptionKey,
  CharacterOptionsState,
} from '../types/password';

const UINT32_RANGE = 0x1_0000_0000;

export function isCryptoSupported(): boolean {
  return (
    typeof globalThis !== 'undefined' &&
    typeof globalThis.crypto?.getRandomValues === 'function'
  );
}

/**
 * Returns a cryptographically secure, unbiased random integer in [0, maxExclusive).
 * Uses rejection sampling to avoid modulo bias.
 */
export function getSecureRandomInt(maxExclusive: number): number {
  if (!isCryptoSupported()) {
    throw new Error(
      'Secure random generation is unavailable because the Web Crypto API is not supported in this browser.',
    );
  }

  if (
    !Number.isInteger(maxExclusive) ||
    maxExclusive <= 0 ||
    maxExclusive > UINT32_RANGE
  ) {
    throw new RangeError(
      `maxExclusive must be an integer between 1 and ${UINT32_RANGE}.`,
    );
  }

  const limit = UINT32_RANGE - (UINT32_RANGE % maxExclusive);
  const buffer = new Uint32Array(1);

  let randomValue = 0;
  do {
    globalThis.crypto.getRandomValues(buffer);
    randomValue = buffer[0];
  } while (randomValue >= limit);

  return randomValue % maxExclusive;
}

/**
 * Shuffles an array using a cryptographically secure Fisher-Yates shuffle.
 */
export function shuffleCharacters(characters: readonly string[]): string[] {
  const result = [...characters];

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = getSecureRandomInt(i + 1);
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }

  return result;
}

export function getSelectedPools(
  options: CharacterOptionsState,
): readonly string[] {
  const keys = Object.keys(CHARACTER_POOLS) as CharacterOptionKey[];
  return keys.filter((key) => options[key]).map((key) => CHARACTER_POOLS[key]);
}

/**
 * Generates a cryptographically secure password matching the requested length
 * and guaranteeing at least one character from every selected category.
 */
export function generatePassword(
  length: number,
  options: CharacterOptionsState,
): string {
  if (!isCryptoSupported()) {
    throw new Error(
      'Your browser does not support the Web Crypto API required for secure password generation.',
    );
  }

  if (
    !Number.isInteger(length) ||
    length < MIN_PASSWORD_LENGTH ||
    length > MAX_PASSWORD_LENGTH
  ) {
    throw new RangeError(
      `Password length must be an integer between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH}.`,
    );
  }

  const selectedPools = getSelectedPools(options);
  if (selectedPools.length === 0) {
    throw new Error(
      'Select at least one character category to generate a password.',
    );
  }

  const passwordChars: string[] = [];

  // Guarantee at least one character from every enabled category.
  for (const pool of selectedPools) {
    passwordChars.push(pool[getSecureRandomInt(pool.length)]);
  }

  // Fill the remaining slots from the combined pool.
  const combinedPool = selectedPools.join('');
  while (passwordChars.length < length) {
    passwordChars.push(combinedPool[getSecureRandomInt(combinedPool.length)]);
  }

  // Unbiased shuffle so mandatory category characters are randomly distributed.
  return shuffleCharacters(passwordChars).join('');
}
