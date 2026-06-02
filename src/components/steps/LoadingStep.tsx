import { useEffect, useState } from 'react';
import { Button } from '../Button';
import { CircularProgress } from '../CircularProgress';
import { ReviewCard } from '../ReviewCard';

interface LoadingStepProps {
  onReset: () => void;
}

const DURATION_MS = 4000; // time to fill 0 → 100%
const TICK_MS = 30;

/**
 * Screen 3 — animated progress from 0% to 100%. Once complete, a "Reset"
 * button appears that returns the flow to step 1. A testimonial card is pinned
 * to the bottom of the screen throughout.
 */
export const LoadingStep = ({ onReset }: LoadingStepProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const increment = 100 / (DURATION_MS / TICK_MS);
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, TICK_MS);

    return () => clearInterval(timer);
  }, []);

  const done = progress >= 100;

  return (
    <div className="animate-step-in flex flex-1 flex-col items-center px-5 pt-16 pb-10">
      <CircularProgress value={progress} />

      <h2 className="mt-10 text-center text-2xl font-bold sm:text-3xl">
        {done ? 'Your plan is ready!' : 'Creating something good for you…'}
      </h2>
      <p className="mt-2 text-center text-muted">
        {done
          ? 'Everything is set — start over whenever you like.'
          : 'This will only take a moment — your item is almost ready.'}
      </p>

      {done && (
        <div className="mt-8">
          <Button type="button" onClick={onReset}>
            Reset
          </Button>
        </div>
      )}

      <div className="mt-auto w-full max-w-[600px] pt-12">
        <ReviewCard />
      </div>
    </div>
  );
};
