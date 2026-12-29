"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type FolderItem = { slug: string; name: string; kind: string; result: string; color: string; photo: string };

const SLOTS = 78; // folders in the endless row; the row wraps around far outside the screen
const DRAG = 46; // pixels of drag that move the row by one folder
const KEY = "folder";

const mod = (n: number, m: number) => ((n % m) + m) % m;

// One diagonal row of folders. The row is moved by drag (it keeps rolling when let go), by the arrows or by the list.
// Only the folder in the middle opens and shows its pictures; opening it grows the front picture into the project page.
export function Folders({ items }: { items: FolderItem[] }) {
  const n = items.length;
  const slots = Math.floor(SLOTS / n) * n;
  const stage = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const pos = useRef(0);
  const target = useRef<number | null>(null);
  const speed = useRef(0);
  const frame = useRef(0);
  const drag = useRef<{ x: number; y: number; at: number; moved: number } | null>(null);
  const [active, setActive] = useState(0);

  const draw = useCallback(() => {
    const box = stage.current;
    if (!box) return;
    const wide = box.clientWidth >= 900;
    const gap = wide ? 25 : 17;
    const open = wide ? 118 : 74;
    const cx = box.clientWidth * (wide ? 0.63 : 0.5);
    const cy = box.clientHeight * (wide ? 0.41 : 0.54);
    els.current.forEach((el, k) => {
      if (!el) return;
      let d = mod(k - pos.current, slots);
      if (d > slots / 2) d -= slots;
      const s = d * gap + open * (d / Math.sqrt(d * d + 0.3));
      const o = Math.max(0, 1 - Math.abs(d));
      el.style.transform = `translate3d(${(cx + s * 0.87).toFixed(1)}px, ${(cy - s * 0.5).toFixed(1)}px, 0) skewY(27deg) scaleX(.8)`;
      el.style.zIndex = String(500 - Math.round(d * 2));
      el.style.setProperty("--open", (o * o * (3 - 2 * o)).toFixed(3));
      el.classList.toggle("is-near", Math.abs(d) < 1);
    });
    setActive(mod(Math.round(pos.current), n));
  }, [n, slots]);

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current);
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(40, now - last) / 16.7;
      last = now;
      if (target.current === null) {
        // Rolling after a throw: slow down, then settle on the nearest folder.
        pos.current += speed.current * dt;
        speed.current *= Math.pow(0.94, dt);
        if (Math.abs(speed.current) < 0.02) target.current = Math.round(pos.current);
      } else {
        const left = target.current - pos.current;
        pos.current += left * (1 - Math.pow(0.84, dt));
        if (Math.abs(left) < 0.002) {
          pos.current = target.current;
          draw();
          return;
        }
      }
      draw();
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [draw]);

  const goTo = useCallback(
    (to: number) => {
      target.current = to;
      speed.current = 0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        pos.current = to;
        draw();
      } else run();
    },
    [draw, run],
  );

  // The shortest way round to a project from where the row stands now.
  const goToItem = useCallback(
    (i: number) => {
      const from = Math.round(target.current ?? pos.current);
      let d = mod(i - from, n);
      if (d > n / 2) d -= n;
      goTo(from + d);
    },
    [goTo, n],
  );

  useEffect(() => {
    let start = 0;
    try {
      start = Math.max(0, items.findIndex((i) => i.slug === sessionStorage.getItem(KEY)));
    } catch {
      // Storage can be blocked; start at the first folder.
    }
    pos.current = start;
    draw();
    stage.current?.classList.add("is-ready");
    const watch = new ResizeObserver(draw);
    if (stage.current) watch.observe(stage.current);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [draw, items]);

  function openProject(i: number) {
    const k = mod(Math.round(pos.current), slots);
    const photo = els.current[k]?.querySelector<HTMLElement>(".photo-front");
    document.querySelectorAll<HTMLElement>(".photo-front").forEach((p) => (p.style.viewTransitionName = ""));
    if (photo && k % n === i) photo.style.viewTransitionName = "cover";
    try {
      sessionStorage.setItem(KEY, items[i].slug);
    } catch {}
    // A full page load on purpose: the browser animates the photo between the two pages.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`/projects/${items[i].slug}/`);
  }

  function onDown(e: React.PointerEvent) {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, at: performance.now(), moved: 0 };
    speed.current = 0;
    cancelAnimationFrame(frame.current);
  }

  function onMove(e: React.PointerEvent) {
    const g = drag.current;
    if (!g) return;
    const along = (e.clientX - g.x) * 0.87 - (e.clientY - g.y) * 0.5;
    const now = performance.now();
    g.moved += Math.abs(along);
    if (g.moved > 5 && !stage.current?.hasPointerCapture(e.pointerId)) stage.current?.setPointerCapture(e.pointerId);
    const step = -along / DRAG;
    pos.current += step;
    speed.current = speed.current * 0.6 + (step / Math.max(8, now - g.at)) * 16.7 * 0.4;
    g.x = e.clientX;
    g.y = e.clientY;
    g.at = now;
    draw();
  }

  function onUp(e: React.PointerEvent) {
    const g = drag.current;
    drag.current = null;
    if (!g) return;
    if (g.moved > 5) {
      if (performance.now() - g.at > 80) speed.current = 0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) goTo(Math.round(pos.current));
      else {
        target.current = null;
        run();
      }
      return;
    }
    const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-slot]");
    if (e.type === "pointercancel" || !hit) return goTo(Math.round(pos.current));
    const k = Number(hit.dataset.slot);
    let d = mod(k - Math.round(pos.current), slots);
    if (d > slots / 2) d -= slots;
    if (d === 0) openProject(k % n);
    else goTo(Math.round(pos.current) + d);
  }

  return (
    <>
      <div
        ref={stage}
        className="folder-stage"
        aria-hidden="true"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {Array.from({ length: slots }, (_, k) => {
          const f = items[k % n];
          return (
            <div
              key={k}
              data-slot={k}
              ref={(el) => {
                els.current[k] = el;
              }}
              className={`folder folder-${f.color}`}
            >
              <span className="folder-back" />
              {[1, 2, 0].map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p} src={f.photo} alt="" draggable={false} className={p === 0 ? "photo photo-front" : `photo photo-${p}`} />
              ))}
              <span className="folder-front" />
            </div>
          );
        })}
      </div>

      <div className="folder-list">
        <div className="flex items-center justify-between pb-2 text-xs text-faint">
          <span>Drag the row, or pick a project</span>
          <span className="flex gap-1">
            <button type="button" className="folder-arrow" aria-label="Previous folder" onClick={() => goTo(Math.round(target.current ?? pos.current) - 1)}>
              ←
            </button>
            <button type="button" className="folder-arrow" aria-label="Next folder" onClick={() => goTo(Math.round(target.current ?? pos.current) + 1)}>
              →
            </button>
          </span>
        </div>
        <ul>
          {items.map((f, i) => (
            <li key={f.slug}>
              <a
                href={`/projects/${f.slug}/`}
                className={`folder-row ${i === active ? "is-active" : ""}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") goToItem(i);
                }}
                onFocus={() => goToItem(i)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  openProject(i);
                }}
              >
                <span className={`folder-dot folder-${f.color}`} />
                <span className="truncate font-medium">{f.name}</span>
                <span className="truncate opacity-70">{f.kind}</span>
                <span className="truncate text-right tabular-nums">{f.result}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
