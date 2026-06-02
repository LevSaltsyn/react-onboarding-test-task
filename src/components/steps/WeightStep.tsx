import { WEIGHT_LIMITS } from '../../constants';
import { getWeightStatus } from '../../utils/weight';
import type { WeightValue } from '../../types/onboarding';
import { Button } from '../Button';
import { UnitToggle } from '../UnitToggle';

interface WeightStepProps {
  weight: WeightValue;
  onChange: (weight: WeightValue) => void;
  onContinue: () => void;
}

/**
 * Screen 2 — "What is your goal weight?". Enter a weight and pick the unit.
 * The value is validated against the per-unit range; the range hint turns red
 * when invalid, the "Goal" card appears once valid, and "Continue" is gated.
 */
export const WeightStep = ({ weight, onChange, onContinue }: WeightStepProps) => {
  const status = getWeightStatus(weight.value, weight.unit);
  const { min, max } = WEIGHT_LIMITS[weight.unit];
  const invalid = status === 'invalid';

  return (
    <div className="animate-step-in flex flex-1 flex-col items-center px-5 pt-12 pb-10">
      <h1 className="text-center text-3xl font-bold sm:text-4xl">
        What is your <span className="text-brand">goal</span> weight?
      </h1>

      <div className="mt-12">
        <UnitToggle unit={weight.unit} onChange={(unit) => onChange({ ...weight, unit })} />
      </div>

      <div className="mt-8 flex items-end justify-center gap-2 border-b border-gray-300 pb-2">
        <input
          type="number"
          inputMode="numeric"
          placeholder="Weight"
          value={weight.value}
          onChange={(event) => onChange({ ...weight, value: event.target.value })}
          aria-invalid={invalid}
          className="w-36 bg-transparent text-right text-5xl font-semibold text-ink/80 placeholder:text-gray-400 focus:outline-none"
        />
        <span className="text-4xl font-bold text-ink">{weight.unit}</span>
      </div>

      <p className={`mt-3 text-sm ${invalid ? 'text-error' : 'text-muted'}`}>
        Please enter a value between{' '}
        <span className={`font-semibold ${invalid ? '' : 'text-ink'}`}>
          {min} {weight.unit}
        </span>{' '}
        and{' '}
        <span className={`font-semibold ${invalid ? '' : 'text-ink'}`}>
          {max} {weight.unit}
        </span>
      </p>

      {status === 'valid' && (
        <div className="mt-8 w-full max-w-[600px] rounded-2xl border border-gray-200 bg-white px-6 py-5 text-center">
          <p className="flex items-center justify-center gap-2 font-semibold text-ink">
            <span aria-hidden="true">⚖️</span> Goal: Lose 5% of your weight
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Even small, steady changes can make a meaningful difference. We&apos;ll support you with
            a balanced plan to help you feel lighter, healthier, and more confident over time.
          </p>
        </div>
      )}

      <div className="mt-auto pt-12">
        <Button type="button" onClick={onContinue} disabled={status !== 'valid'}>
          Continue
        </Button>
      </div>
    </div>
  );
};
