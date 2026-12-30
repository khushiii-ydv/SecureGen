export type CharacterOptionKey =
  | 'uppercase'
  | 'lowercase'
  | 'numbers'
  | 'symbols';

export interface CharacterOptionsState {
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

export interface CharacterOptionConfig {
  key: CharacterOptionKey;
  label: string;
  sample: string;
}

export type StrengthLevel = 'Weak' | 'Medium' | 'Strong' | 'Very Strong';

export interface StrengthResult {
  level: StrengthLevel;
  score: 1 | 2 | 3 | 4;
}
