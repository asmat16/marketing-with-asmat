"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { FLY, REDUCED, TALL, useMedia } from "./device";

const GAP = 1500;
const REVEAL =
  ".rv, .tag, .founder blockquote > *, .head, .cta-l, .wordmark, .svc-list > li, .facts > li, .rows > *, .quotes > figure, .lines > *, .directory > a, .journey-card, .questions > details, .cta-r li, .plane, .act, .bars";
const clamp = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);
const pageBox = (el: Element) => {
  const rect = el.getBoundingClientRect();
  return { top: rect.top + window.scrollY, h: rect.height };
};

/**
 * Motion for every Studio page. One frame loop reads the scroll position and writes
 * transforms, opacities and a few custom properties. Content is complete without it.
 */
export function StudioMotion() {
  const cursor = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const calm = useMedia(REDUCED);
  const tall = useMedia(TALL);
  const wide = useMedia(FLY);
  const scenes = !tall ? null : wide ? "fly" : "stack";

  useEffect(() => {
    const cur = cursor.current;
    const root = cur?.closest<HTMLElement>(".studio");
    if (!cur || !root) return;

    const cleanups: (() => void)[] = [];
    const listen = (target: EventTarget, type: string, fn: (event: never) => void, passive = true) => {
      target.addEventListener(type, fn as EventListener, { passive });
      cleanups.push(() => target.removeEventListener(type, fn as EventListener));
    };
    const one = (selector: string, scope: ParentNode = root) => scope.querySelector<HTMLElement>(selector);
    const all = (selector: string, scope: ParentNode = root) => Array.from(scope.querySelectorAll<HTMLElement>(selector));

    let vh = window.innerHeight;
    let vw = window.innerWidth;
    const flag = () => root.classList.toggle("scrolled", window.scrollY > vh * 0.6);

    // Links to a place on this page scroll there every time, even when the address already points to it.
    let lenis: Lenis | null = null;
    listen(
      root,
      "click",
      (event: MouseEvent) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const href = (event.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']")?.getAttribute("href") ?? "";
        const id = href.startsWith("#") ? href.slice(1) : pathname === "/" && href.startsWith("/#") ? href.slice(2) : "";
        const target = id ? document.getElementById(id) : null;
        if (!target) return;
        event.preventDefault();
        const top = id === "top";
        history.replaceState(null, "", top ? pathname : `#${id}`);
        // Wait for the full-screen menu to let go of the page first.
        window.setTimeout(() => {
          const y = top ? 0 : target.getBoundingClientRect().top + window.scrollY - 80;
          if (lenis) {
            lenis.start();
            lenis.scrollTo(y, { duration: 1.4, force: true });
          } else window.scrollTo({ top: y, behavior: calm ? "auto" : "smooth" });
        }, 40);
      },
      false,
    );

    // The header takes the opposite tone of whatever section is behind it.
    const darks = all("main > .inv, footer > .inv").map((el) => ({ el, top: 0, h: 0 }));
    const placeDarks = () => darks.forEach((item) => Object.assign(item, pageBox(item.el)));
    const tone = (y: number, flip: boolean | null = null) =>
      root.classList.toggle("on-dark", flip ?? darks.some(({ top, h }) => top <= y + 36 && y + 36 < top + h));

    const html = document.documentElement;
    if (!scenes) delete html.dataset.scenes;
    if (scenes !== "fly") {
      // Put everything back in the normal page flow.
      all(".stage, .plane, .hero .iris").forEach((el) => ["transform", "opacity", "visibility", "pointer-events"].forEach((name) => el.style.removeProperty(name)));
    }
    if (calm) {
      delete html.dataset.motion;
      const update = () => {
        flag();
        placeDarks();
        tone(window.scrollY);
      };
      update();
      listen(window, "scroll", update);
      return () => cleanups.forEach((fn) => fn());
    }

    html.dataset.motion = "on";
    if (scenes) html.dataset.scenes = scenes;
    (window as { __studio?: boolean }).__studio = true;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // ---------- smooth scrolling on desktop pointers ----------
    if (fine) {
      lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
      all(".menu-in, textarea").forEach((el) => el.setAttribute("data-lenis-prevent", ""));
      listen(window, "studio:menu", (event: CustomEvent<boolean>) => (event.detail ? lenis?.stop() : lenis?.start()));
    }
    // ---------- scenes ----------
    const hero = scenes ? one(".hero") : null;
    const heroPin = one(".hero .pin");
    const stage = one(".stage");
    const eye = one("[data-eye]");
    const pupil = one(".pupil");
    const irisIn = one(".hero .iris");
    const work = scenes === "fly" ? one(".work") : null;
    const stack = scenes === "stack";
    const track = one(".track");
    const cam = one(".cam");
    const planes = all(".plane");
    const ghost = one(".ghost");
    const irisOut = one(".iris-out");
    const count = one(".count b");
    const method = scenes ? one(".method") : null;
    const slide = one(".slide");
    const bar = one(".bar i");
    const numerals = all(".act-n");
    const fills = all(".fill").map((el) => ({ el, words: all(".w", el), lit: -1, top: 0, h: 0 }));
    const opens = all("[data-open]").map((el) => ({ el, top: 0, h: 0 }));
    const drifts = all("[data-drift]").map((el) => ({ el, k: Number(el.dataset.drift) || 1, top: 0, h: 0 }));
    const progress = one(".progress");
    let pageH = 0;
    const rules = all("[data-line]").map((el) => ({ el, top: 0, h: 0 }));
    const M = { heroTop: 0, heroH: 0, heroRun: 1, heroPin: 0, methodPin: 0, dot: 1, pupil: 0, far: 0, workTop: 0, workH: 0, farOut: 0, methodTop: 0, methodH: 0 };
    const opacity = new WeakMap<HTMLElement, number>();
    let strips: Animation[] = [];

    function measure() {
      vh = window.innerHeight;
      vw = window.innerWidth;
      pageH = html.scrollHeight;
      placeDarks();
      [...fills, ...opens].forEach((item) => Object.assign(item, pageBox(item.el)));
      rules.forEach((item) => Object.assign(item, pageBox(item.el.parentElement ?? item.el)));
      drifts.forEach((item) => {
        const keep = item.el.style.getPropertyValue("--dy");
        item.el.style.setProperty("--dy", "0");
        Object.assign(item, pageBox(item.el));
        item.el.style.setProperty("--dy", keep || "0");
      });
      if (hero && heroPin && stage && eye) {
        ({ top: M.heroTop, h: M.heroH } = pageBox(hero));
        // Measure the pinned box, not the window: a phone's window grows when its address bar slides away.
        M.heroPin = heroPin.offsetHeight;
        const next = hero.nextElementSibling;
        M.heroRun = Math.max(1, (next ? pageBox(next).top : M.heroTop + M.heroH) + (stack ? 150 : 0) - M.heroTop - M.heroPin);
        const em = parseFloat(getComputedStyle(eye).fontSize) || 100;
        const keep = stage.style.transform;
        stage.style.transform = "none";
        const pin = heroPin.getBoundingClientRect();
        const glyph = eye.getBoundingClientRect();
        // The line mask does not move while the headline rises, so take the height from it.
        const line = (eye.closest(".l") ?? eye).getBoundingClientRect();
        stage.style.transform = keep;
        const ex = glyph.left + glyph.width / 2 - pin.left;
        const ey = line.top + 0.47 * em - pin.top;
        M.pupil = em * 0.1;
        M.far = Math.hypot(Math.max(ex, vw - ex), Math.max(ey, M.heroPin - ey));
        M.dot = (M.far * 1.06) / 3;
        heroPin.style.setProperty("--dot", `${(M.dot * 2).toFixed(1)}px`);
        heroPin.style.setProperty("--ex", `${ex.toFixed(1)}px`);
        heroPin.style.setProperty("--ey", `${ey.toFixed(1)}px`);
      }
      if (work && irisOut) {
        ({ top: M.workTop, h: M.workH } = pageBox(work));
        irisOut.style.setProperty("--ex", "50%");
        irisOut.style.setProperty("--ey", "46%");
        M.farOut = Math.hypot(vw / 2, vh * 0.54);
      }
      if (method) {
        ({ top: M.methodTop, h: M.methodH } = pageBox(method));
        M.methodPin = one(".pin", method)?.offsetHeight ?? vh;
      }
    }

    let nearest = -1;
    function frame(y: number) {
      flag();
      let flip: boolean | null = null;
      progress?.style.setProperty("--sp", clamp(y / Math.max(1, pageH - vh)).toFixed(4));

      // 1. The headline comes closer while the pupil opens into the next scene.
      if (hero && stage && irisIn && y < M.heroTop + M.heroH) {
        const p = clamp((y - M.heroTop) / M.heroRun);
        const scale = 1 + p * p * (stack ? 1.5 : 2.4);
        stage.style.transform = p > 0 ? `scale(${scale.toFixed(4)})` : "none";
        const grow = Math.pow(clamp((p - 0.06) / (stack ? 0.94 : 0.8)), 2.3);
        const r = p > 0.01 ? M.pupil * scale + grow * M.far * 1.06 : 0;
        if (stack) {
          // A plain round box that is hidden until the visitor scrolls, so it can never cover the first screen.
          irisIn.style.visibility = r ? "visible" : "hidden";
          irisIn.style.transform = `scale(${(r / M.dot).toFixed(4)})`;
        } else irisIn.style.setProperty("--r", r.toFixed(1));
        flip = grow > 0.8;
      }

      // 2. Fly through the work, one plane at a time.
      if (work && track && y > M.workTop - vh && y < M.workTop + M.workH) {
        const p = clamp((y - M.workTop) / (M.workH - vh));
        const from = -1000;
        const to = (planes.length - 1) * GAP + 760;
        const z = from + clamp(p / 0.9) * (to - from);
        track.style.setProperty("--z", z.toFixed(1));
        ghost?.style.setProperty("--gp", clamp(p * 5).toFixed(3));
        let near = 0;
        planes.forEach((plane, i) => {
          const depth = z - i * GAP;
          const o =
            depth < -3600 ? 0
            : depth < -2000 ? (depth + 3600) / 1600
            : depth < 160 ? 1
            : depth < 600 ? 1 - (depth - 160) / 440
            : 0;
          if (opacity.get(plane) !== o) {
            opacity.set(plane, o);
            plane.style.opacity = o.toFixed(3);
            plane.style.pointerEvents = depth > -1500 && depth < 320 ? "auto" : "none";
            plane.style.visibility = o === 0 ? "hidden" : "visible";
          }
          // The words slide in every time a card comes close.
          if (depth > -1250) plane.classList.toggle("on", o > 0);
          else if (depth < -1450) plane.classList.remove("on");
          if (depth > -GAP * 0.55) near = i;
        });
        if (count && near !== nearest) {
          nearest = near;
          count.textContent = String(near + 1).padStart(2, "0");
        }
        const out = clamp((p - 0.9) / 0.1);
        irisOut?.style.setProperty("--r", out > 0 ? (Math.pow(out, 1.8) * M.farOut * 1.08).toFixed(1) : "0");
        if (p > 0) flip = Math.pow(out, 1.8) < 0.8;
      }

      // On phones the case studies stack: each card slides over the one before it, which steps back.
      if (stack && planes.length) {
        const box = planes.map((plane) => plane.getBoundingClientRect().top);
        if (box[0] < vh && box[box.length - 1] > -vh) {
          const height = planes[0].offsetHeight;
          let back = 0;
          for (let i = planes.length - 1; i >= 0; i--) {
            planes[i].style.setProperty("--back", back.toFixed(3));
            // The words slide in every time a card comes up.
            if (box[i] < vh * 0.66) planes[i].classList.add("on");
            else if (box[i] > vh * 0.88) planes[i].classList.remove("on");
            if (i > 0) back += clamp(1 - (box[i] - box[i - 1] - 10) / height);
          }
        }
      }

      tone(y, stack || y < M.workTop + M.workH ? flip : null);

      // 6. The method moves sideways while the page holds.
      if (method && slide && y > M.methodTop - vh && y < M.methodTop + M.methodH) {
        const p = clamp((y - M.methodTop) / (M.methodH - M.methodPin));
        const at = p * (slide.children.length - 1);
        slide.style.setProperty("--sx", (at * vw).toFixed(1));
        bar?.style.setProperty("--p", p.toFixed(3));
        numerals.forEach((el, i) => el.style.setProperty("--par", ((i - at) * vw * -0.22).toFixed(1)));
      }

      fills.forEach((fill) => {
        if (y + vh < fill.top - 50 || y > fill.top + fill.h + vh) return;
        const lit = Math.round(clamp((y + vh * 0.9 - fill.top) / (vh * 0.55 + fill.h)) * fill.words.length);
        if (lit === fill.lit) return;
        fill.lit = lit;
        fill.words.forEach((word, i) => word.classList.toggle("lit", i < lit));
      });
      opens.forEach((item) => {
        if (y + vh < item.top - 50 || y > item.top + item.h + 50) return;
        item.el.style.setProperty("--o", clamp((item.top - y - vh * 0.22) / (vh * 0.6)).toFixed(3));
      });
      drifts.forEach((item) => {
        if (y + vh < item.top - 200 || y > item.top + item.h + 200) return;
        item.el.style.setProperty("--dy", (((item.top + item.h / 2 - (y + vh / 2)) / vh) * 70 * item.k).toFixed(1));
      });
      rules.forEach((item) => {
        if (y + vh < item.top || y > item.top + item.h) return;
        item.el.style.setProperty("--p", clamp((y + vh * 0.65 - item.top) / item.h).toFixed(3));
      });
    }

    // Big numbers count up the first time they are seen.
    function countUp(el: HTMLElement | null) {
      const [, before, digits, after] = el?.textContent?.match(/^(\D*)(\d+)(.*)$/) ?? [];
      if (!el || !digits) return;
      const text = el.textContent ?? "";
      const start = performance.now();
      const step = (now: number) => {
        const t = clamp((now - start) / 1400);
        el.textContent = t < 1 ? `${before}${Math.round(Number(digits) * (1 - Math.pow(1 - t, 4)))}${after}` : text;
        if (t < 1 && el.isConnected) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    // ---------- reveals ----------
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          if (entry.target.matches(".facts > li")) countUp(entry.target.querySelector("b"));
          reveal.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    // Thumbnails start fully "before", then the "after" side sweeps in.
    const sweep = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          delete (entry.target as HTMLElement).dataset.wait;
          sweep.unobserve(entry.target);
        }),
      { threshold: 0.45 },
    );
    const seen = new WeakSet<Element>();
    function scan() {
      all(REVEAL).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.parentElement && el.matches("li, figure, details, a, section, .journey-card")) {
          el.style.setProperty("--k", String(Array.prototype.indexOf.call(el.parentElement.children, el) % 6));
        }
        reveal.observe(el);
      });
      all("[data-journey]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.getBoundingClientRect().top < vh * 0.8) return;
        el.dataset.wait = "";
        sweep.observe(el);
      });
      strips = all(".mq-track").flatMap((el) => el.getAnimations());
    }

    // ---------- frame loop ----------
    let raf = 0;
    let dirty = true;
    let lastY = -1;
    let lastT = performance.now();
    let boost = 0;
    let rate = 1;
    const refresh = () => {
      measure();
      dirty = true;
    };
    function tick(time: number) {
      lenis?.raf(time);
      const y = window.scrollY;
      // Moving strips speed up with the scroll.
      boost = Math.max(boost * 0.92, Math.min(7, (Math.abs(y - lastY) / Math.max(8, time - lastT)) * 4));
      lastT = time;
      const next = boost > 0.02 ? 1 + boost : 1;
      if (next !== rate) {
        rate = next;
        strips.forEach((strip) => (strip.playbackRate = rate));
      }
      if (dirty || y !== lastY) {
        dirty = false;
        lastY = y;
        frame(y);
      }
      raf = requestAnimationFrame(tick);
    }

    measure();
    scan();
    lastY = window.scrollY;
    frame(lastY);
    raf = requestAnimationFrame(tick);
    listen(window, "resize", refresh);
    listen(window, "load", refresh);
    if (hero) listen(hero, "animationend", refresh);
    document.fonts?.ready.then(refresh);
    const settle = window.setTimeout(() => {
      refresh();
      scan();
    }, 1600);
    let queued = 0;
    const rescan = () => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        scan();
        refresh();
      });
    };
    const resized = new ResizeObserver(rescan);
    resized.observe(root);
    const changed = new MutationObserver((records) => {
      if (records.some((record) => record.addedNodes.length && !(record.target as Element).closest?.(".trail, .tile, .count"))) rescan();
    });
    const main = one("main");
    if (main) changed.observe(main, { childList: true, subtree: true });

    cleanups.push(() => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(queued);
      window.clearTimeout(settle);
      reveal.disconnect();
      sweep.disconnect();
      resized.disconnect();
      changed.disconnect();
      lenis?.destroy();
    });

    // ---------- pointer: the eye, the camera, pictures, cards, cursor ----------
    if (fine) {
      // A soft light follows the pointer across dark scenes.
      let lit: HTMLElement | null = null;
      let lightQueued = false;
      let px = 0;
      let py = 0;
      listen(document, "pointermove", (event: PointerEvent) => {
        px = event.clientX;
        py = event.clientY;
        if (lightQueued) return;
        lightQueued = true;
        requestAnimationFrame(() => {
          lightQueued = false;
          const el = document.elementFromPoint(px, py)?.closest<HTMLElement>(".inv") ?? null;
          if (lit && lit !== el) {
            lit.style.setProperty("--lx", "-999px");
            lit.style.setProperty("--ly", "-999px");
          }
          lit = el;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          el.style.setProperty("--lx", `${(px - rect.left).toFixed(0)}px`);
          el.style.setProperty("--ly", `${(py - rect.top).toFixed(0)}px`);
        });
      });

      // The pupil looks at the pointer until the dive begins.
      if (hero && eye && pupil) {
        listen(hero, "pointermove", (event: PointerEvent) => {
          if (window.scrollY > M.heroTop + 4) return;
          const rect = eye.getBoundingClientRect();
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 2);
          const length = Math.hypot(dx, dy) || 1;
          const reach = Math.min(1, length / 260);
          pupil.style.setProperty("--px", ((dx / length) * reach * 0.085).toFixed(4));
          pupil.style.setProperty("--py", ((dy / length) * reach * 0.11).toFixed(4));
        });
        listen(window, "scroll", () => {
          if (window.scrollY <= 4) return;
          pupil.style.setProperty("--px", "0");
          pupil.style.setProperty("--py", "0");
        });
      }

      // Look around inside the fly-through.
      if (work && cam) {
        listen(work, "pointermove", (event: PointerEvent) => {
          cam.style.perspectiveOrigin = `${(50 + (event.clientX / vw - 0.5) * 16).toFixed(2)}% ${(46 + (event.clientY / vh - 0.5) * 14).toFixed(2)}%`;
        });
      }

      // Services: a picture rides with the pointer.
      all(".svc").forEach((svc) => {
        const peek = one(".peek", svc);
        const list = one(".svc-list", svc);
        if (!peek || !list) return;
        let x = 0;
        let y = 0;
        let tx = 0;
        let ty = 0;
        let running = false;
        let shown = "";
        const ride = () => {
          x += (tx - x) * 0.16;
          y += (ty - y) * 0.16;
          peek.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
          if (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) requestAnimationFrame(ride);
          else running = false;
        };
        listen(list, "pointermove", (event: PointerEvent) => {
          tx = event.clientX;
          ty = event.clientY;
          const src = (event.target as Element).closest<HTMLElement>("[data-peek]")?.dataset.peek;
          if (src) {
            if (src !== shown) {
              shown = src;
              peek.style.backgroundImage = `url("${src}")`;
            }
            if (!peek.classList.contains("on")) {
              x = tx;
              y = ty;
              peek.classList.add("on");
            }
          }
          if (!running) {
            running = true;
            requestAnimationFrame(ride);
          }
        });
        listen(list, "pointerleave", () => peek.classList.remove("on"));
      });

      // Statement: pictures appear along the pointer's path.
      all("[data-trail]").forEach((section) => {
        const urls = (section.dataset.trail ?? "").split(",");
        const layer = one(".trail", section);
        if (!layer || !urls[0]) return;
        const pool: HTMLImageElement[] = [];
        let next = 0;
        let used = 0;
        let lx: number | null = null;
        let ly = 0;
        listen(section, "pointermove", (event: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          if (lx === null) {
            lx = x;
            ly = y;
            return;
          }
          if (Math.hypot(x - lx, y - ly) < 130) return;
          const angle = Math.atan2(y - ly, x - lx);
          lx = x;
          ly = y;
          if (pool.length < 7) {
            const img = document.createElement("img");
            img.alt = "";
            img.decoding = "async";
            layer.appendChild(img);
            pool.push(img);
          }
          const el = pool[next++ % pool.length];
          el.src = urls[used++ % urls.length];
          const hw = el.offsetWidth / 2;
          const hh = el.offsetHeight / 2;
          const turn = `rotate(${(Math.random() * 14 - 7).toFixed(1)}deg)`;
          const at = `translate3d(${(x - hw).toFixed(0)}px,${(y - hh).toFixed(0)}px,0) ${turn}`;
          el.animate(
            [
              { transform: `translate3d(${(x - hw - Math.cos(angle) * 40).toFixed(0)}px,${(y - hh - Math.sin(angle) * 40).toFixed(0)}px,0) ${turn} scale(.6)`, opacity: 0 },
              { transform: `${at} scale(1)`, opacity: 1, offset: 0.18 },
              { transform: `${at} scale(1)`, opacity: 1, offset: 0.6 },
              { transform: `translate3d(${(x - hw).toFixed(0)}px,${(y - hh + 50).toFixed(0)}px,0) ${turn} scale(.92)`, opacity: 0 },
            ],
            { duration: 1500, easing: "cubic-bezier(.16,1,.3,1)" },
          );
        });
        listen(section, "pointerleave", () => (lx = null));
        cleanups.push(() => pool.forEach((img) => img.remove()));
      });

      // Cards tilt toward the pointer.
      all("[data-tilt]").forEach((el) => {
        const inner = el.firstElementChild as HTMLElement | null;
        if (!inner) return;
        listen(el, "pointermove", (event: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          inner.style.setProperty("--tx", (((event.clientX - rect.left) / rect.width - 0.5) * 9).toFixed(2));
          inner.style.setProperty("--ty", ((0.5 - (event.clientY - rect.top) / rect.height) * 7).toFixed(2));
          inner.style.setProperty("--ts", "1.05");
        });
        listen(el, "pointerleave", () => {
          inner.style.setProperty("--tx", "0");
          inner.style.setProperty("--ty", "0");
          inner.style.setProperty("--ts", "1");
        });
      });

      // Cursor: a dot that grows over links and carries a word over pictures.
      const label = one("b", cur);
      let cx = 0;
      let cy = 0;
      let gx = 0;
      let gy = 0;
      let moving = false;
      let word = "";
      const follow = () => {
        cx += (gx - cx) * 0.22;
        cy += (gy - cy) * 0.22;
        cur.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
        if (Math.abs(gx - cx) + Math.abs(gy - cy) > 0.2) requestAnimationFrame(follow);
        else moving = false;
      };
      listen(document, "pointermove", (event: PointerEvent) => {
        gx = event.clientX;
        gy = event.clientY;
        if (!cur.classList.contains("on")) {
          cx = gx;
          cy = gy;
          cur.classList.add("on");
        }
        const target = event.target as Element | null;
        const text = target?.closest?.<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
        if (text && text !== word && label) {
          word = text;
          label.textContent = text;
        }
        cur.classList.toggle("label", text !== "");
        cur.classList.toggle("link", text === "" && !!target?.closest?.("a, button, summary, label"));
        if (!moving) {
          moving = true;
          requestAnimationFrame(follow);
        }
      });
      listen(html, "pointerleave", () => cur.classList.remove("on"));
      cleanups.push(() => cur.classList.remove("on", "label", "link"));
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname, calm, scenes]);

  return <div ref={cursor} className="cur" aria-hidden="true"><i><b /></i></div>;
}
