import { usePersistentState } from '../hooks/usePersistentState';
import { STORAGE_KEY, TOTAL_STEPS } from '../constants';
import { isWeightValid } from '../utils/weight';
import type { OnboardingState, WeightValue } from '../types/onboarding';
import { TopBar } from './TopBar';
import { GoalStep } from './steps/GoalStep';
import { WeightStep } from './steps/WeightStep';
import { LoadingStep } from './steps/LoadingStep';

const INITIAL_STATE: OnboardingState = {
  step: 1,
  goalId: null,
  weight: { value: '', unit: 'lbs' },
};

/**
 * Top-level flow controller. Owns the shared state (current step + entered
 * data), persists it to localStorage, restores it on reload, and renders the
 * active screen. A guard keeps the user from landing on a step whose
 * prerequisites aren't met (e.g. after editing localStorage by hand).
 */
export const Onboarding = () => {
  const [state, setState] = usePersistentState<OnboardingState>(STORAGE_KEY, INITIAL_STATE);
  const { step, goalId, weight } = state;

  const goTo = (next: number) => setState((prev) => ({ ...prev, step: next }));
  const selectGoal = (id: string) => setState((prev) => ({ ...prev, goalId: id }));
  const changeWeight = (next: WeightValue) => setState((prev) => ({ ...prev, weight: next }));
  const reset = () => setState(INITIAL_STATE);

  const safeStep = ((): number => {
    if (step >= 2 && !goalId) return 1;
    if (step >= 3 && !isWeightValid(weight.value, weight.unit)) return goalId ? 2 : 1;
    return Math.min(Math.max(step, 1), TOTAL_STEPS);
  })();

  return (
    <div className="flex min-h-screen flex-col">
      {safeStep < 3 && (
        <TopBar step={safeStep} canGoBack={safeStep > 1} onBack={() => goTo(safeStep - 1)} />
      )}

      {/* key={safeStep} replays the enter animation on every step change. */}
      <div key={safeStep} className="flex flex-1 flex-col">
        {safeStep === 1 && (
          <GoalStep goalId={goalId} onSelect={selectGoal} onContinue={() => goTo(2)} />
        )}
        {safeStep === 2 && (
          <WeightStep weight={weight} onChange={changeWeight} onContinue={() => goTo(3)} />
        )}
        {safeStep === 3 && <LoadingStep onReset={reset} />}
      </div>
    </div>
  );
};
