"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState, type PointerEvent, type ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  primary?: boolean;
  download?: boolean;
};

export function MagneticButton({ href, children, primary = false, download }: Props) {
  const reduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 22 });
  const springY = useSpring(y, { stiffness: 280, damping: 22 });

  useEffect(() => {
    const pointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setCanHover(pointer.matches);
    update();
    pointer.addEventListener("change", update);
    return () => pointer.removeEventListener("change", update);
  }, []);

  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (!canHover || reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 12);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 12);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.a
      href={href}
      download={download}
      className={`btn magnetic-button ${primary ? "magnetic-button-primary" : ""}`}
      style={{ x: springX, y: springY }}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      <span className="relative z-10">{children}</span>
    </motion.a>
  );
}
