"use client";

import * as React from "react";
import { animate } from "framer-motion";

/** Animate a number from 0 → `value` once, returning the live display value. */
export function useCountUp(value: number, duration = 1.1) {
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [value, duration]);

  return display;
}
