import { useState } from 'preact/hooks';

/** Estado que sobrevive a ir y volver de una ficha (sessionStorage). */
export function useSessionState<T>(key: string, initial: T): [T, (v: T) => void] {
  const [v, setV] = useState<T>(() => {
    try {
      const raw = sessionStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  return [
    v,
    (next: T) => {
      setV(next);
      try {
        sessionStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* modo privado: no pasa nada */
      }
    },
  ];
}
