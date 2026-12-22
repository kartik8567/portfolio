"use client";

import { useEffect, useState } from "react";

// Section links for the sticky left panel; the section at the top third of the screen is highlighted.
export function SideNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = items[0]?.id;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= line) current = i.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = items[items.length - 1]?.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul className="mt-10 [@media(min-height:860px)]:mt-14">
        {items.map((i) => {
          const on = i.id === active;
          return (
            <li key={i.id}>
              <a href={`#${i.id}`} className="group flex items-center gap-4 py-1.5 [@media(min-height:860px)]:py-2" aria-current={on ? "true" : undefined}>
                <span
                  className={`h-px transition-all duration-300 ${on ? "w-16 bg-accent" : "w-8 bg-faint group-hover:w-16 group-hover:bg-fg"}`}
                />
                <span
                  className={`font-mono text-xs uppercase tracking-[0.2em] transition-colors ${on ? "text-fg" : "text-faint group-hover:text-fg"}`}
                >
                  {i.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
