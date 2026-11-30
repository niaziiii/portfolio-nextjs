import { useEffect, useState } from "react";

const storagePrefix = "portfolio:job-search:opened:";
const highlightDuration = 6 * 60 * 60 * 1000;

export function useRecentSearches() {
  const [opened, setOpened] = useState<Map<string, number>>(() => new Map());

  useEffect(() => {
    function syncFromStorage() {
      const now = Date.now();
      const recent = new Map<string, number>();
      try {
        for (let index = 0; index < localStorage.length; index++) {
          const key = localStorage.key(index);
          if (!key?.startsWith(storagePrefix)) continue;

          const expiresAt = Number(localStorage.getItem(key));
          if (Number.isFinite(expiresAt) && expiresAt > now) {
            recent.set(key.slice(storagePrefix.length), expiresAt);
          }
        }
      } catch {
        return;
      }
      setOpened(recent);
    }

    function onStorage(event: StorageEvent) {
      if (event.key === null || event.key.startsWith(storagePrefix)) syncFromStorage();
    }

    syncFromStorage();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (opened.size === 0) return;

    function clearExpired() {
      const now = Date.now();
      setOpened((current) => new Map([...current].filter(([, expiresAt]) => expiresAt > now)));
    }

    const nextExpiry = Math.min(...opened.values());
    const timer = window.setTimeout(clearExpired, Math.max(0, nextExpiry - Date.now()));
    return () => window.clearTimeout(timer);
  }, [opened]);

  function recordOpened(href: string) {
    const expiresAt = Date.now() + highlightDuration;
    try {
      localStorage.setItem(storagePrefix + href, String(expiresAt));
    } catch {
      // Keep the highlight for this page when browser storage is unavailable.
    }
    setOpened((current) => new Map(current).set(href, expiresAt));
  }

  return { opened, recordOpened };
}
