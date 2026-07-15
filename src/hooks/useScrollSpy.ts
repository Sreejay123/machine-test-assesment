"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which of the given section ids the scroll position is currently
 * "inside", using a rAF-throttled scroll listener and getBoundingClientRect.
 * A fixed reference line near the top of the viewport (just under the
 * floating navbar) decides which section is active.
 */
export function useScrollSpy(sectionIds: string[], referenceRatio = 0.25) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const referenceY = window.innerHeight * referenceRatio;

      let current = elements[0].id;
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= referenceY) {
          current = el.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(","), referenceRatio]);

  return activeId;
}
