import { TOTAL_STEPS } from '../constants';

interface TopBarProps {
  step: number;
  canGoBack: boolean;
  onBack: () => void;
}

/**
 * Sticky header shown on the selection/input steps: a back chevron plus a
 * linear progress bar that fills as the user advances through the flow.
 */
export const TopBar = ({ step, canGoBack, onBack }: TopBarProps) => {
  const progress = (step / TOTAL_STEPS) * 100;

  return (
    <header className="flex items-center gap-5 border-b border-gray-200 bg-white px-6 py-5">
      <button
        type="button"
        onClick={onBack}
        disabled={!canGoBack}
        aria-label="Go back"
        className="shrink-0 text-ink transition disabled:cursor-default disabled:opacity-30"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div
        className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-brand-teal to-brand-green transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
};
