import type { Goal, Unit } from './types/onboarding';

/** Number of screens in the onboarding flow. */
export const TOTAL_STEPS = 3;

/** localStorage key for the persisted onboarding state. */
export const STORAGE_KEY = 'onboarding-state-v1';

/** Screen 1 — five selectable options (single choice). */
export const GOALS: Goal[] = [
  { id: 'wish1', label: 'wish1', emoji: '😪' },
  { id: 'wish2', label: 'wish2', emoji: '🥵' },
  { id: 'wish3', label: 'wish3', emoji: '⚖️' },
  { id: 'wish4', label: 'wish4', emoji: '💚' },
  { id: 'wish5', label: 'wish5', emoji: '😊' },
];

/** Toggle order: lbs first (the default), then kg. */
export const UNITS: Unit[] = ['lbs', 'kg'];

/** Screen 2 — valid weight range per unit (from the Figma design). */
export const WEIGHT_LIMITS: Record<Unit, { min: number; max: number }> = {
  lbs: { min: 22, max: 485 },
  kg: { min: 10, max: 200 },
};

/** Screen 3 — the testimonial shown in the review card. */
export const REVIEW = {
  name: 'John',
  rating: 5,
  text: 'I love this website! It makes practicing so easy and relaxing.',
} as const;
