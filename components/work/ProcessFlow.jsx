"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { BsCheckLg } from "react-icons/bs";

import { cn } from "@/lib/utils";

/** ProcessFlow: the real order of a job. Steps tick off once as it scrolls into view. */
const ProcessFlow = ({ title, steps }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (done >= steps.length) return;
    // Set after mount, so the first render matches the server.
    if (reduced) {
      setDone(steps.length);
      return;
    }
    if (!inView) return;
    const timer = setTimeout(() => setDone((n) => n + 1), 450);
    return () => clearTimeout(timer);
  }, [inView, reduced, done, steps.length]);

  return (
    <figure ref={ref} className="card p-6 md:p-8">
      <figcaption className="font-display text-xl font-semibold text-white">{title}</figcaption>
      <ol className="mt-7 grid sm:grid-cols-3 sm:gap-y-8 lg:grid-cols-6">
        {steps.map((step, i) => (
          <li
            key={step}
            className="relative flex items-center gap-4 pb-6 last:pb-0 sm:flex-col sm:items-start sm:gap-3 sm:pb-0 sm:pr-4"
          >
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-0 left-5 top-10 w-px transition-colors duration-500 sm:bottom-auto sm:left-10 sm:right-0 sm:top-5 sm:h-px sm:w-auto",
                  i < done - 1 ? "bg-accent" : "bg-white/15"
                )}
              />
            )}
            <span
              aria-hidden
              className={cn(
                "relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border font-mono text-sm transition-colors duration-500",
                i < done ? "border-accent bg-accent text-primary" : "border-white/20 bg-surface-2 text-white/70"
              )}
            >
              {i < done ? <BsCheckLg /> : i + 1}
            </span>
            <span className="text-sm font-medium leading-snug text-white">{step}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
};

export default ProcessFlow;
