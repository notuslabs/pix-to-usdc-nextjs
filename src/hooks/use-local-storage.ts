import { useState } from "react";

export function useLocalStorage(key: string) {
  const [value, setValue] = useState(() => localStorage.getItem(key));

  function save(next: string) {
    localStorage.setItem(key, next);
    setValue(next);
  }

  function clear() {
    localStorage.removeItem(key);
    setValue(null);
  }

  return { value, save, clear };
}
