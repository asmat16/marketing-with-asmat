"use client";

import { useSyncExternalStore } from "react";

/** The pinned, scroll-driven scenes: computers only. Phones and tablets scroll the page normally. */
export const SCENES =
  "(hover: hover) and (pointer: fine) and (min-width: 900px) and (min-height: 541px) and (prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";
export const TOUCH = "(hover: none), (pointer: coarse), (max-width: 899px)";

export function useMedia(query: string) {
  return useSyncExternalStore(
    (change) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", change);
      return () => media.removeEventListener("change", change);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
