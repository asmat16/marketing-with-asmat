"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { allCases, caseSlugAliases } from "@/lib/case-studies";
import { CaseBody } from "./CaseBody";
import { CloseIcon } from "./CloseIcon";

const PATH = "/case-studies/";
const find = (slug: string | null) =>
  allCases.find((study) => study.slug === (caseSlugAliases[slug ?? ""] ?? slug)) ?? null;

/**
 * Opens any case study link on top of the current page, so closing it puts the visitor back where they were.
 * The links still point at the real case study pages for search engines, new tabs and visitors without JavaScript.
 */
export function CaseViewer() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const pushed = useRef(false);
  const [slug, setSlug] = useState<string | null>(null);
  const study = find(slug);
  const off = pathname.startsWith(PATH);

  useEffect(() => {
    if (off) return;
    const read = () => {
      const next = find(new URLSearchParams(window.location.search).get("case"));
      if (!next) pushed.current = false;
      setSlug(next?.slug ?? null);
    };
    const frame = requestAnimationFrame(read);
    const onClick = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.<HTMLAnchorElement>(`a[href^="${PATH}"]`);
      const next = link && find(link.getAttribute("href")!.slice(PATH.length));
      if (!next) return;
      event.preventDefault();
      const url = `${window.location.pathname}?case=${next.slug}`;
      if (dialog.current?.open) window.history.replaceState(null, "", url);
      else {
        window.history.pushState(null, "", url);
        pushed.current = true;
      }
      setSlug(next.slug);
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", read);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", read);
    };
  }, [off]);

  const open = study !== null && !off;
  useEffect(() => {
    if (!open) return;
    const box = dialog.current;
    const html = document.documentElement;
    const before = html.style.overflow;
    box?.showModal();
    scroller.current?.focus();
    html.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("studio:menu", { detail: true }));
    return () => {
      box?.close();
      html.style.overflow = before;
      window.dispatchEvent(new CustomEvent("studio:menu", { detail: false }));
    };
  }, [open]);

  useEffect(() => {
    scroller.current?.scrollTo(0, 0);
  }, [slug]);

  const close = () => {
    if (pushed.current) window.history.back();
    else {
      window.history.replaceState(null, "", window.location.pathname);
      setSlug(null);
    }
  };

  if (!study || off) return null;
  const at = allCases.indexOf(study);
  const step = (by: number) => `${PATH}${allCases[(at + by + allCases.length) % allCases.length].slug}`;

  return (
    <dialog
      ref={dialog}
      className="case-view"
      aria-labelledby="case-title"
      data-lenis-prevent=""
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        close();
      }}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div className="case-panel">
        <div className="case-bar">
          <span>Case {String(at + 1).padStart(2, "0")} / {allCases.length}</span>
          <a href={step(-1)}>← <em>Previous</em></a>
          <a href={step(1)}><em>Next</em> →</a>
          <button type="button" className="case-close" onClick={close}>Close <CloseIcon /></button>
        </div>
        <div ref={scroller} tabIndex={-1} className="case-scroll"><CaseBody study={study} /></div>
      </div>
    </dialog>
  );
}
