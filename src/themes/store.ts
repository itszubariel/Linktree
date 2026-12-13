import { useSyncExternalStore } from "react";
import { HOST_THEME, IS_MOM_HOST } from "../lib/host";
import type { Season } from "./types";
import { THEME_DEFS } from "./defs";

const KEY = "zub-theme";

const IDS = THEME_DEFS.map((t) => t.id);

function compute(): Season | null {
  if (typeof window === "undefined" || IS_MOM_HOST) return null;
  try {
    const url = new URL(window.location.href);
    const q = url.searchParams.get("theme");
    if (q) {
      localStorage.setItem(KEY, q);
      url.searchParams.delete("theme");
      history.replaceState(
        history.state,
        "",
        url.pathname + url.search + url.hash,
      );
    }
    const v = localStorage.getItem(KEY) as Season | null;
    return v && IDS.includes(v) ? v : HOST_THEME;
  } catch {
    return null;
  }
}

let current = compute();

const listeners = new Set<() => void>();

export function setSeason(id: Season | null) {
  try {
    if (id) localStorage.setItem(KEY, id);
    else localStorage.removeItem(KEY);
  } catch {
    return;
  }
  current = compute();
  listeners.forEach((l) => l());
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
