"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Slides side by side in a track that scrolls and snaps one at a time, with
 * arrows and a dot per slide. Every slide is as tall as the tallest.
 */
export function FeaturedCarousel({
  labels,
  children,
}: {
  /** A name for each slide, for its dot */
  labels: string[];
  children: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const count = Children.count(children);

  // The slide nearest the track's left edge, kept up to date as it scrolls
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setCurrent(Math.round(el.scrollLeft / el.clientWidth));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const go = (index: number) => {
    const el = track.current;
    if (!el) return;
    const next = (index + count) % count;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
    >
      <div ref={track} className="carousel-track">
        {Children.map(children, (child, i) => (
          <div
            className="carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            inert={i !== current}
          >
            {child}
          </div>
        ))}
      </div>
      {count > 1 && (
        <div className="carousel-controls">
          <ul className="carousel-dots">
            {labels.map((label, i) => (
              <li key={label}>
                <button
                  type="button"
                  aria-label={label}
                  aria-current={i === current || undefined}
                  onClick={() => go(i)}
                />
              </li>
            ))}
          </ul>
          <div className="carousel-arrows">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => go(current - 1)}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => go(current + 1)}
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
