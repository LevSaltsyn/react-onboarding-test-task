import { WEIGHT_LIMITS } from '../constants';
import type { Unit, WeightStatus } from '../types/onboarding';

/**
 * Classify a raw weight string against the valid range for the given unit.
 *
 * - `empty`   — nothing entered yet (neutral; "Continue" stays disabled).
 * - `invalid` — not a number, or outside the allowed range.
 * - `valid`   — a number within range.
 */
export const getWeightStatus = (rawValue: string, unit: Unit): WeightStatus => {
  const trimmed = rawValue.trim();
  if (trimmed === '') return 'empty';

  const value = Number(trimmed);
  const { min, max } = WEIGHT_LIMITS[unit];

  if (Number.isNaN(value) || value < min || value > max) return 'invalid';
  return 'valid';
};

/** Convenience predicate used to gate navigation and guard restored state. */
export const isWeightValid = (rawValue: string, unit: Unit): boolean =>
  getWeightStatus(rawValue, unit) === 'valid';
