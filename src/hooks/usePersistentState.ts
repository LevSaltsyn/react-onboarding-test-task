import { useEffect, useState } from 'react';

/**
 * `useState` that mirrors its value to `localStorage`, so the data survives a
 * full page reload. The initial value is read back from storage on first mount,
 * falling back to `fallback` when nothing is stored or parsing fails.
 *
 * @param key      Storage key to read from / write to.
 * @param fallback Value used when there is nothing valid in storage.
 */
export const usePersistentState = <T>(key: string, fallback: T) => {
  const [state, setState] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? (JSON.parse(stored) as T) : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Storage may be unavailable (private mode / quota exceeded) — ignore.
    }
  }, [key, state]);

  return [state, setState] as const;
};
