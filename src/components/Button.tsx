import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

/**
 * Primary call-to-action button (Continue / Reset). Uses the brand teal→green
 * gradient and fades out when disabled, matching the Figma design.
 */
export const Button = ({ children, className = '', ...props }: ButtonProps) => (
  <button
    className={`w-[200px] rounded-xl bg-linear-to-r from-brand-teal to-brand-green px-8 py-3.5 text-base font-semibold text-white shadow-sm transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    {...props}
  >
    {children}
  </button>
);
