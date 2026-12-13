import { useLayoutEffect, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";

export const motionOk = () =>
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const MAIN = new Set([
  "/",
  "/portfolio",
  "/projects",
  "/wiki",
  "/snippet",
  "/contact",
  "/anime-list",
  "/manga-list",
]);

export const pick = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)];

export const rnd = (a: number, b: number) => a + Math.random() * (b - a);

let notFound = false;
const listeners = new Set<() => void>();

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

export function useNotFoundPage() {
  useLayoutEffect(() => {
    notFound = true;
    listeners.forEach((l) => l());
    return () => {
      notFound = false;
      listeners.forEach((l) => l());
    };
  }, []);
}

export function useMainPage() {
  const { pathname } = useLocation();
  const missing = useSyncExternalStore(
    subscribe,
    () => notFound,
    () => false,
  );
  const p = pathname.replace(/\/+$/, "") || "/";
  return MAIN.has(p) || missing;
}
