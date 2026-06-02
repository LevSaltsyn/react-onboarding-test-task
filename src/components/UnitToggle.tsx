import { UNITS } from '../constants';
import type { Unit } from '../types/onboarding';

interface UnitToggleProps {
  unit: Unit;
  onChange: (unit: Unit) => void;
}

/**
 * Segmented pill toggle for the unit of measurement (lbs / kg). The active
 * segment carries the brand gradient.
 */
export const UnitToggle = ({ unit, onChange }: UnitToggleProps) => (
  <div
    className="inline-flex rounded-full bg-white p-1 shadow-sm"
    role="group"
    aria-label="Unit of measurement"
  >
    {UNITS.map((option) => {
      const active = option === unit;
      return (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          aria-pressed={active}
          className={`rounded-full px-7 py-1.5 text-sm font-semibold transition ${
            active
              ? 'bg-linear-to-r from-brand-teal to-brand-green text-white shadow-sm'
              : 'text-ink'
          }`}
        >
          {option}
        </button>
      );
    })}
  </div>
);
