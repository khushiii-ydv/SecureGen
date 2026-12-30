import { CHARACTER_POOLS } from '../constants/passwordOptions';
import type { CharacterOptionKey, StrengthResult } from '../types/password';

function countMatchedCategories(password: string): number {
  const keys = Object.keys(CHARACTER_POOLS) as CharacterOptionKey[];
  let count = 0;

  for (const key of keys) {
    const pool = CHARACTER_POOLS[key];
    for (const ch of password) {
      if (pool.includes(ch)) {
        count += 1;
        break;
      }
    }
  }

  return count;
}

/**
 * Evaluates password strength using a transparent heuristic based on length,
 * character category count, and character diversity.
 * Note: This is an estimate and not a formal security audit.
 */
export function evaluatePasswordStrength(
  password: string,
): StrengthResult | null {
  if (!password) {
    return null;
  }

  const length = password.length;
  const categoryCount = countMatchedCategories(password);
  const uniqueRatio = new Set(password).size / length;

  let points = 0;

  // Length contribution
  if (length >= 18) {
    points += 50;
  } else if (length >= 14) {
    points += 40;
  } else if (length >= 11) {
    points += 30;
  } else if (length >= 8) {
    points += 20;
  } else {
    points += 10;
  }

  // Category count contribution
  if (categoryCount >= 4) {
    points += 35;
  } else if (categoryCount === 3) {
    points += 28;
  } else if (categoryCount === 2) {
    points += 18;
  } else if (categoryCount === 1) {
    points += 8;
  }

  // Character diversity contribution
  if (uniqueRatio >= 0.85 && length >= 8) {
    points += 15;
  } else if (uniqueRatio >= 0.65) {
    points += 10;
  } else if (uniqueRatio >= 0.45) {
    points += 5;
  }

  // Keep short passwords (< 8 chars) from being overstated.
  if (length < 8) {
    return categoryCount >= 3
      ? { level: 'Medium', score: 2 }
      : { level: 'Weak', score: 1 };
  }

  if (points >= 85 && length >= 12 && categoryCount >= 3) {
    return { level: 'Very Strong', score: 4 };
  }

  if (points >= 65) {
    return { level: 'Strong', score: 3 };
  }

  if (points >= 45) {
    return { level: 'Medium', score: 2 };
  }

  return { level: 'Weak', score: 1 };
}
