"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { EffectCreative } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { Button } from "@/components/ui/button";

import "swiper/css";
import "swiper/css/effect-creative";

type Slide = {
  id: string;
  name: string;
  label: string;
  cover: ReactNode;
  details: ReactNode;
};

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function ProjectCarousel({ id, title, previous, next, direction, vertical, slides }: {
  id: string;
  title: string;
  previous: string;
  next: string;
  direction: "ltr" | "rtl";
  vertical: boolean;
  slides: Slide[];
}) {
  const [viewport, api] = useEmblaCarousel({
    align: "center",
    direction,
    loop: true,
    duration: 40,
    breakpoints: { [motionQuery]: { duration: 0 } },
  });
  const stack = useRef<SwiperInstance>(null);
  const reduceMotion = useSyncExternalStore(subscribeToMotionPreference, () => window.matchMedia(motionQuery).matches, () => false);
  const [selected, setSelected] = useState(0);
  const viewportId = `${id}-viewport`;
  const PreviousIcon = vertical ? ChevronUpIcon : ChevronLeftIcon;
  const NextIcon = vertical ? ChevronDownIcon : ChevronRightIcon;
  const previousKey = vertical ? "ArrowUp" : direction === "rtl" ? "ArrowRight" : "ArrowLeft";
  const nextKey = vertical ? "ArrowDown" : direction === "rtl" ? "ArrowLeft" : "ArrowRight";

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);

  function move(forward: boolean) {
    if (vertical) {
      if (forward) stack.current?.slideNext();
      else stack.current?.slidePrev();
    } else if (forward) api?.scrollNext();
    else api?.scrollPrev();
  }

  return (
    <section aria-labelledby={id} className="project-carousel min-w-0">
      <h3 id={id} className="project-carousel-title text-lg font-semibold sm:text-xl">{title}</h3>
      <div className="project-arrows flex shrink-0 gap-2">
        <Button type="button" variant="outline" size="icon" className="size-11 rounded-full lg:size-10" aria-label={previous} aria-controls={viewportId} onClick={() => move(false)}>
          <PreviousIcon data-icon="inline-start" aria-hidden="true" className={vertical ? undefined : "rtl:rotate-180"} />
        </Button>
        <Button type="button" variant="outline" size="icon" className="size-11 rounded-full lg:size-10" aria-label={next} aria-controls={viewportId} onClick={() => move(true)}>
          <NextIcon data-icon="inline-start" aria-hidden="true" className={vertical ? undefined : "rtl:rotate-180"} />
        </Button>
      </div>
      <div
        id={viewportId}
        ref={vertical ? undefined : viewport}
        data-orientation={vertical ? "vertical" : "horizontal"}
        role="group"
        aria-labelledby={id}
        className="project-viewport focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget || (event.key !== previousKey && event.key !== nextKey)) return;
          event.preventDefault();
          move(event.key === nextKey);
        }}
      >
        {vertical ? (
          <Swiper
            className="project-stack"
            modules={[EffectCreative]}
            direction="vertical"
            effect="creative"
            creativeEffect={{
              prev: { translate: [0, "-72%", 0], opacity: 0, scale: 0.98 },
              next: { translate: [0, "11%", -45], opacity: 0.72, scale: 0.93 },
            }}
            loop
            speed={reduceMotion ? 0 : 580}
            onSwiper={(instance) => { stack.current = instance; }}
            onRealIndexChange={(instance) => setSelected(instance.realIndex)}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={slide.id} inert={index !== selected}>{slide.cover}</SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <ul role="list" className="project-track">
            {slides.map((slide, index) => (
              <li key={slide.id} className="project-slide" data-selected={index === selected} inert={index !== selected}>
                {slide.cover}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="project-indicators flex justify-center">
        {slides.map((slide, index) => (
          <Button
            key={slide.id}
            type="button"
            variant="ghost"
            size="icon"
            className="project-dot size-11 rounded-full lg:size-8"
            aria-label={slide.label}
            aria-controls={viewportId}
            aria-pressed={index === selected}
            onClick={() => {
              if (vertical) stack.current?.slideToLoop(index);
              else api?.scrollTo(index);
            }}
          >
            <span aria-hidden="true" />
          </Button>
        ))}
      </div>
      <div className="project-details">
        {slides.map((slide, index) => (
          <div key={slide.id} data-selected={index === selected} inert={index !== selected}>{slide.details}</div>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">{slides[selected]?.name}</p>
    </section>
  );
}
