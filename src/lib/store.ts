import { useSyncExternalStore } from "react";

type Listener = () => void;

export type Store<T> = {
  get: () => T;
  set: (next: T | ((current: T) => T)) => void;
  subscribe: (listener: Listener) => () => void;
  initial: T;
};

/** A tiny value shared by components that are far apart, such as the cart. */
export function createStore<T>(initial: T): Store<T> {
  let value = initial;
  const listeners = new Set<Listener>();

  return {
    initial,
    get: () => value,
    set(next) {
      const updated = typeof next === "function" ? (next as (current: T) => T)(value) : next;
      if (Object.is(updated, value)) return;
      value = updated;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/**
 * The same, but remembered on the visitor's own phone or computer. `read` turns
 * whatever was saved into a safe value, because old or broken data can be there.
 */
export function createSavedStore<T>(key: string, initial: T, read: (saved: unknown) => T): Store<T> {
  const store = createStore(initial);
  let loaded = false;

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const saved = window.localStorage.getItem(key);
      if (saved) store.set(read(JSON.parse(saved)));
    } catch {
      // Private mode or broken data: start fresh.
    }
    // Keep a second open tab in step.
    window.addEventListener("storage", (event) => {
      if (event.key !== key) return;
      try {
        store.set(event.newValue ? read(JSON.parse(event.newValue)) : initial);
      } catch {
        store.set(initial);
      }
    });
  };

  return {
    ...store,
    get() {
      load();
      return store.get();
    },
    set(next) {
      load();
      store.set(next);
      try {
        const value = store.get();
        if (Object.is(value, initial)) window.localStorage.removeItem(key);
        else window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Not saved, but it still works until the page is closed.
      }
    },
  };
}

/** The server always sees the initial value, so the first render matches. */
export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, () => store.initial);
}
