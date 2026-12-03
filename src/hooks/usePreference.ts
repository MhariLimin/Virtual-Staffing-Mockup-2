import { useCallback, useState } from 'react';

/* A value kept on <html data-*> and in localStorage (set before first paint by index.html). Storage
   can be unavailable, so every access is guarded. */
export function usePreference<T extends string>(attribute: 'theme' | 'blueprint', storageKey: string) {
  const [value, setValue] = useState<T>(() => document.documentElement.dataset[attribute] as T);

  const update = useCallback(
    (next: T) => {
      document.documentElement.dataset[attribute] = next;
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        /* storage blocked: lasts until reload */
      }
      setValue(next);
    },
    [attribute, storageKey],
  );

  return [value, update] as const;
}
