"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Next.js keeps the previous scroll position when `html { scroll-behavior: smooth }`
 * is set, so a new page opens mid-way. Force an instant jump: top of the page,
 * or the hash target flush under the sticky header.
 */
function jumpToDestination() {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";

  const hash = window.location.hash;
  if (hash.length > 1) {
    const id = decodeURIComponent(hash.slice(1));
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
  } else {
    window.scrollTo(0, 0);
  }

  root.style.scrollBehavior = previous;
}

export function ScrollOnNavigate() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    jumpToDestination();
    const frame = requestAnimationFrame(jumpToDestination);
    const timers = [0, 50, 150, 400].map((delay) =>
      window.setTimeout(jumpToDestination, delay),
    );
    window.addEventListener("hashchange", jumpToDestination);
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("hashchange", jumpToDestination);
    };
  }, [pathname]);

  return null;
}
