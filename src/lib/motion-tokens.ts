// Motion Foundations — Shared Tokens & Spring Presets
// Strictly follows motion-foundations, emil-design-eng & fixing-motion-performance

export const motionTokens = {
  duration: {
    instant: 0.08,
    fast: 0.18,
    normal: 0.32,
    slow: 0.58,
    crawl: 1.0,
  },
  easing: {
    // Emil Kowalski strong ease-out & smooth editorial curves (no ease-in!)
    smooth: [0.22, 1, 0.36, 1] as const,
    snappyOut: [0.23, 1, 0.32, 1] as const,
    drawer: [0.32, 0.72, 0, 1] as const,
    sharp: [0.4, 0, 0.2, 1] as const,
    linear: [0, 0, 1, 1] as const,
  },
  distance: {
    xs: 4,
    sm: 10,
    md: 18,
    lg: 26,
    xl: 44,
  },
  scale: {
    subtle: 0.98,
    press: 0.97,
    modalEnter: 0.96,
    pop: 1.02,
  },
  stagger: {
    tight: 0.05,
    normal: 0.075,
    relaxed: 0.095,
  },
} as const;

export const springs = {
  snappy: { type: "spring" as const, stiffness: 320, damping: 30 },
  gentle: { type: "spring" as const, stiffness: 135, damping: 18 },
  editorial: { type: "spring" as const, stiffness: 110, damping: 20, mass: 0.9 },
  bouncy: { type: "spring" as const, stiffness: 380, damping: 14 },
  instant: { type: "spring" as const, stiffness: 600, damping: 38 },
  release: { type: "spring" as const, stiffness: 210, damping: 22, restDelta: 0.001 },
} as const;
