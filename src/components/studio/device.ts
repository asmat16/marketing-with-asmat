"use client";

import { useSyncExternalStore } from "react";

/** Scroll scenes need a screen that is tall enough and a visitor who accepts motion. */
export const TALL = "(min-height: 541px) and (prefers-reduced-motion: no-preference)";
/** Computers fly through the case studies. Every other tall screen gets a stack of cards ("stack"). */
export const FLY = "(hover: hover) and (pointer: fine) and (min-width: 900px)";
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
