/** Unit of measurement for the weight step. */
export type Unit = 'lbs' | 'kg';

/** A selectable option on the first ("main wish") step. */
export interface Goal {
  id: string;
  label: string;
  emoji: string;
}

/** The weight value the user enters, kept as a raw string alongside its unit. */
export interface WeightValue {
  value: string;
  unit: Unit;
}

/** Whole onboarding state — persisted to localStorage and restored on reload. */
export interface OnboardingState {
  step: number;
  goalId: string | null;
  weight: WeightValue;
}

/** Validation result for the entered weight. */
export type WeightStatus = 'empty' | 'invalid' | 'valid';
