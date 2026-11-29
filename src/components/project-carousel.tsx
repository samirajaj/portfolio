"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

export function ProjectCarousel({ id, title, previous, next, children }: {
  id: string;
  title: string;
  previous: string;
  next: string;
  children: ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const trackId = `${id}-track`;

  useEffect(() => {
    const list = track.current;
    if (!list) return;

    const updateEdges = () => {
      const position = Math.abs(list.scrollLeft);
      const start = position <= 1;
      const end = list.scrollWidth - list.clientWidth - position <= 1;
      setEdges((current) => current.start === start && current.end === end ? current : { start, end });
    };

    const observer = new ResizeObserver(updateEdges);
    observer.observe(list);
    list.addEventListener("scroll", updateEdges, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function move(direction: -1 | 1) {
    const list = track.current;
    if (!list) return;
    const [first, second] = list.children;
    if (!first || !second) return;
    const step = second.getBoundingClientRect().x - first.getBoundingClientRect().x;
    list.scrollBy({ left: direction * step });
  }

  return (
    <div className="min-w-0">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 id={id} className="text-lg font-semibold sm:text-xl">{title}</h3>
        <div className="flex shrink-0 gap-2">
          <Button type="button" variant="outline" size="icon" className="size-11" aria-label={previous} aria-controls={trackId} disabled={edges.start} onClick={() => move(-1)}>
            <ChevronLeftIcon data-icon="inline-start" aria-hidden="true" className="rtl:rotate-180" />
          </Button>
          <Button type="button" variant="outline" size="icon" className="size-11" aria-label={next} aria-controls={trackId} disabled={edges.end} onClick={() => move(1)}>
            <ChevronRightIcon data-icon="inline-start" aria-hidden="true" className="rtl:rotate-180" />
          </Button>
        </div>
      </div>
      <ul
        id={trackId}
        ref={track}
        role="list"
        aria-labelledby={id}
        className="project-track focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
          move((event.key === "ArrowLeft") === rtl ? 1 : -1);
        }}
      >
        {children}
      </ul>
    </div>
  );
}
