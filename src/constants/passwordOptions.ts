import type {
  CharacterOptionConfig,
  CharacterOptionKey,
  CharacterOptionsState,
} from '../types/password';

export const MIN_PASSWORD_LENGTH = 6;
export const MAX_PASSWORD_LENGTH = 32;
export const DEFAULT_PASSWORD_LENGTH = 12;

export const DEFAULT_CHARACTER_OPTIONS: CharacterOptionsState = {
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
};

export const CHARACTER_POOLS: Record<CharacterOptionKey, string> = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&()_+-=[]{};,.',
};

export const CHARACTER_OPTIONS: readonly CharacterOptionConfig[] = [
  { key: 'uppercase', label: 'Uppercase', sample: 'A-Z' },
  { key: 'lowercase', label: 'Lowercase', sample: 'a-z' },
  { key: 'numbers', label: 'Numbers', sample: '0-9' },
  { key: 'symbols', label: 'Symbols', sample: CHARACTER_POOLS.symbols },
];
