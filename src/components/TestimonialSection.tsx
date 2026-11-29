import { useCallback, useEffect, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from 'lucide-react';
import { PARAXYL_TESTIMONIALS } from '../data/paraxylData';
import type { TestimonialItem } from '../types/catalog';

interface TestimonialSectionProps {
  onSelectServiceForQuote: (serviceTitle: string, prefillNote?: string) => void;
}

const AUTO_ADVANCE_MS = 6500;

export function TestimonialSection({ onSelectServiceForQuote }: TestimonialSectionProps) {
  const testimonials: TestimonialItem[] = PARAXYL_TESTIMONIALS;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const total = testimonials.length;
  const current = testimonials[activeIndex];

  const goToIndex = useCallback(
    (nextIdx: number, dir?: 1 | -1) => {
      const normalized = ((nextIdx % total) + total) % total;
      setDirection(dir ?? (nextIdx >= activeIndex ? 1 : -1));
      setActiveIndex(normalized);
    },
    [activeIndex, total]
  );

  const handleNext = useCallback(() => {
    goToIndex(activeIndex + 1, 1);
  }, [activeIndex, goToIndex]);

  const handlePrev = useCallback(() => {
    goToIndex(activeIndex - 1, -1);
  }, [activeIndex, goToIndex]);

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion, total]);

  const handleRegionKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    }
  };

  return (
    <section
      id="testimonials"
      aria-roledescription="carousel"
      aria-label="Client testimonials and verified business outcomes"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onKeyDown={handleRegionKeyDown}
      className="border-b border-slate-800 bg-slate-950 py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-400">
              Client Outcomes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Trusted by regional businesses, schools, and logistics teams.
            </h2>
          </div>

          {/* Accessible Carousel Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="mr-2 font-mono text-xs font-medium tracking-wide text-slate-400 tabular-nums">
              0{activeIndex + 1} / 0{total}
            </span>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume review rotation' : 'Pause review rotation'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors duration-150 hover:border-slate-700 hover:text-white cursor-pointer"
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition-colors duration-150 hover:border-slate-700 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition-colors duration-150 hover:border-slate-700 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Animated Slide Stage (Compositor-only opacity + transform) */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={current.id}
              custom={direction}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * 28 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -28 }
              }
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.24,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-live="polite"
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Quote Column */}
              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-medium tracking-wide text-slate-400">
                      {current.serviceUsed}
                      <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                      <span>{current.location}</span>
                    </p>
                    <Quote className="h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                  </div>

                  <blockquote className="mt-5 font-display text-lg font-medium leading-relaxed tracking-wide text-slate-100 sm:text-2xl sm:leading-relaxed">
                    “{current.quote}”
                  </blockquote>
                </div>

                <div className="mt-8 flex flex-col justify-between gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-display text-base font-bold text-white">
                      {current.authorName}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-400">
                      {current.authorRole}, {current.organization}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectServiceForQuote(
                        current.serviceUsed,
                        `Interested in results similar to ${current.organization} (${current.serviceUsed}).`
                      )
                    }
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
                  >
                    <span>Request Quote for Similar Setup</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right Measurable Outcome Column */}
              <div className="flex flex-col justify-between border-t border-slate-800 bg-slate-900 p-6 sm:p-10 lg:col-span-4 lg:border-t-0 lg:border-l">
                <div>
                  <p className="text-xs font-medium tracking-wide text-slate-400">
                    Measured Impact
                  </p>
                  <div className="mt-3 font-display text-4xl font-bold tracking-tight text-white tabular-nums sm:text-5xl">
                    {current.outcomeMetric}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {current.outcomeContext}
                  </p>
                </div>

                <div className="mt-8 border-t border-slate-800 pt-5">
                  <p className="text-xs font-medium text-slate-400">
                    Solution Delivered
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {current.serviceUsed}
                  </p>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Bottom Client Selector Strip */}
        <div
          role="tablist"
          aria-label="Select client testimonial"
          className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
        >
          {testimonials.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => goToIndex(idx)}
                className={`flex min-h-[48px] flex-col justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-blue-500 bg-slate-900 text-white'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span className="truncate text-xs font-semibold">
                  {item.organization}
                </span>
                <span className="mt-0.5 truncate text-[11px] text-slate-400">
                  {item.outcomeMetric} · {item.location.split(',')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
