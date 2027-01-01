import { useCallback, useState } from 'react';
import { loadJSON, saveJSON } from '../utils/storage';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => loadJSON<T>(key, initialValue));

  const setStoredValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = next instanceof Function ? next(prev) : next;
        saveJSON(key, resolved);
        return resolved;
      });
    },
    [key],
  );

  const reset = useCallback(() => {
    setValue(initialValue);
    saveJSON(key, initialValue);
  }, [key, initialValue]);

  return [value, setStoredValue, reset] as const;
}
