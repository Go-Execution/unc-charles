"use client";

import { useReducedMotion } from "motion/react";
import { motionTokens } from "@/lib/motion-tokens";

export function useSafeMotion(distanceY: number = motionTokens.distance.md) {
  const reduce = useReducedMotion();

  return {
    reduce: Boolean(reduce),
    initial: { opacity: 0, y: reduce ? 0 : distanceY },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : -motionTokens.distance.sm },
  };
}
