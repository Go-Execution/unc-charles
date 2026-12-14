"use client";

import React, { memo, useEffect, useRef } from "react";
import {
  motion,
  useAnimation,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { motionTokens, springs } from "@/lib/motion-tokens";

/**
 * 1. GPU-composited top scroll progress bar (scaleX only — zero layout/paint thrash)
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, springs.snappy);

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] origin-left bg-[#B84A27]"
      style={{ scaleX: smoothProgress }}
    />
  );
}

/**
 * 2. Viewport-once Reveal wrapper (SSR-safe, GPU transform + opacity only)
 */
export function Reveal({
  children,
  delay = 0,
  distance = motionTokens.distance.md,
  className = "",
  id,
}: {
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  className?: string;
  id?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: motionTokens.duration.slow,
        delay,
        ease: motionTokens.easing.smooth,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 3. Stagger container & child item (0.075s interval per motion-patterns Rule 5)
 */
const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: motionTokens.stagger.normal,
      delayChildren: 0.06,
    },
  },
};

const staggerItemVariants = {
  hidden: { opacity: 0, y: motionTokens.distance.md },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.slow,
      ease: motionTokens.easing.smooth,
    },
  },
};

export function StaggerGroup({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * 4. Isolated, memoized live status pulse dot that pauses when tab is hidden
 *    (motion-advanced Rule 2 + design-taste-frontend Section 9.B)
 */
export const LivePulseDot = memo(function LivePulseDot({
  colorClass = "bg-[#5EC27D]",
}: {
  colorClass?: string;
}) {
  const controls = useAnimation();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const startPulse = () => {
      void controls.start({
        scale: [1, 1.35, 1],
        opacity: [1, 0.55, 1],
        transition: {
          repeat: Infinity,
          duration: 2.2,
          ease: motionTokens.easing.linear,
        },
      });
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        controls.stop();
      } else {
        startPulse();
      }
    };

    startPulse();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      controls.stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [controls, reduce]);

  return (
    <span className="relative inline-flex h-2.5 w-2.5 shrink-0 items-center justify-center">
      {!reduce && (
        <motion.span
          animate={controls}
          className={`absolute inset-0 rounded-full ${colorClass} opacity-60`}
        />
      )}
      <span className={`relative h-2 w-2 rounded-full ${colorClass}`} />
    </span>
  );
});

/**
 * 5. Mouse-only 3D Spring Tilt Container (uses MotionValues outside React render cycle;
 *    completely inert on touch/mobile so mobile scrolling stays 100% native 60fps)
 */
export function MouseTiltFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [4.5, -4.5]), springs.editorial);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-5.5, 5.5]), springs.editorial);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx);
    rawY.set(ny);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
