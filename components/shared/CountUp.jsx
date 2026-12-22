"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const format = (n) => Math.round(n).toLocaleString("en-US");

/** CountUp: the real figure is in the HTML; it counts up once when scrolled into view. */
const CountUp = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (n) => {
        el.textContent = format(n) + suffix;
      },
    });
    return () => {
      controls.stop();
      el.textContent = format(value) + suffix;
    };
  }, [inView, reduced, value, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(value) + suffix}
    </span>
  );
};

export default CountUp;
