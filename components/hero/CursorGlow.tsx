"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, type RefObject } from "react";

export function CursorGlow({ targetRef }: { targetRef: RefObject<HTMLElement | null> }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 55, damping: 24, mass: 0.8 });
  const springY = useSpring(y, { stiffness: 55, damping: 24, mass: 0.8 });

  useEffect(() => {
    const target = targetRef.current;
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!target || reduceMotion || !finePointer.matches) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = target.getBoundingClientRect();
      x.set(event.clientX - bounds.left - bounds.width / 2);
      y.set(event.clientY - bounds.top - bounds.height * 0.28);
    };
    const reset = () => { x.set(0); y.set(0); };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerleave", reset);
    return () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerleave", reset);
    };
  }, [reduceMotion, targetRef, x, y]);

  return <motion.div aria-hidden="true" className="hero-cursor-glow" style={{ x: springX, y: springY }} />;
}
