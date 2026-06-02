import { GOALS } from '../../constants';
import { Button } from '../Button';

interface GoalStepProps {
  goalId: string | null;
  onSelect: (id: string) => void;
  onContinue: () => void;
}

/**
 * Screen 1 — "What is your main wish?". Pick exactly one option; the selected
 * row is highlighted and "Continue" is enabled only once a choice is made.
 */
export const GoalStep = ({ goalId, onSelect, onContinue }: GoalStepProps) => (
  <div className="animate-step-in flex flex-1 flex-col items-center px-5 pt-12 pb-10">
    <h1 className="text-center text-3xl font-bold sm:text-4xl">What is your main wish?</h1>

    <ul className="mt-10 flex w-full max-w-[600px] flex-col gap-4">
      {GOALS.map((goal) => {
        const selected = goal.id === goalId;
        return (
          <li key={goal.id}>
            <button
              type="button"
              onClick={() => onSelect(goal.id)}
              aria-pressed={selected}
              className={`flex w-full items-center gap-3 rounded-2xl bg-white px-5 py-5 text-left text-lg shadow-sm ring-2 transition ${
                selected ? 'ring-brand-green' : 'ring-transparent hover:ring-gray-200'
              }`}
            >
              <span className="text-2xl">{goal.emoji}</span>
              <span className="font-medium">{goal.label}</span>
            </button>
          </li>
        );
      })}
    </ul>

    <div className="mt-auto pt-12">
      <Button type="button" onClick={onContinue} disabled={!goalId}>
        Continue
      </Button>
    </div>
  </div>
);
