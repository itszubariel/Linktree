import { useSyncExternalStore } from "react";
import { HOST_THEME, IS_MOM_HOST } from "../lib/host";
import type { Season } from "./types";
import { THEME_DEFS } from "./defs";
import { DEFAULT_THEME } from "./default";

const KEY = "zub-theme";
const NONE = "none";
const TAG = `@${DEFAULT_THEME ?? NONE}`;

const IDS = THEME_DEFS.map((t) => t.id);

let defaulted = false;

function save(id: string) {
  localStorage.setItem(KEY, id + TAG);
}

function compute(): Season | null {
  defaulted = false;
  if (typeof window === "undefined" || IS_MOM_HOST) return null;
  try {
    const url = new URL(window.location.href);
    const q = url.searchParams.get("theme");
    if (q) {
      save(q);
      url.searchParams.delete("theme");
      history.replaceState(
        history.state,
        "",
        url.pathname + url.search + url.hash,
      );
    }
    const raw = localStorage.getItem(KEY);
    if (raw?.endsWith(TAG)) {
      const v = raw.slice(0, -TAG.length);
      if (v === NONE) return null;
      if (IDS.includes(v as Season)) return v as Season;
    }
    if (HOST_THEME) return HOST_THEME;
    defaulted = !!DEFAULT_THEME;
    return DEFAULT_THEME;
  } catch {
    return null;
  }
}

let current = compute();

const listeners = new Set<() => void>();

export function setSeason(id: Season | null) {
  try {
    save(id ?? NONE);
  } catch {
    return;
  }
  current = compute();
  listeners.forEach((l) => l());
}

export function isDefaulted(): boolean {
  return defaulted;
}

export function getSeason(): Season | null {
  return current;
}

export function useSeason(): Season | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => null,
  );
}
