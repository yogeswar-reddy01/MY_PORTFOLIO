"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { profile } from "@/lib/data";

export function PortraitCard() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const [spotlightVisible, setSpotlightVisible] = useState(false);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const spotlightX = useMotionValue(0);
  const spotlightY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 160, damping: 22 });
  const springRotateY = useSpring(rotateY, { stiffness: 160, damping: 22 });
  const springSpotlightX = useSpring(spotlightX, { stiffness: 100, damping: 20 });
  const springSpotlightY = useSpring(spotlightY, { stiffness: 100, damping: 20 });
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  useEffect(() => {
    const pointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setCanHover(pointer.matches);
    update();
    pointer.addEventListener("change", update);
    return () => pointer.removeEventListener("change", update);
  }, []);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!canHover || reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateY.set(x * 12);
    rotateX.set(y * -12);
    spotlightX.set(event.clientX - bounds.left);
    spotlightY.set(event.clientY - bounds.top);
    setSpotlightVisible(true);
  };
  const reset = () => {
    setSpotlightVisible(false);
    rotateX.set(0);
    rotateY.set(0);
    spotlightX.set(0);
    spotlightY.set(0);
  };

  return (
    <motion.div
      ref={frameRef}
      className="portrait-parallax"
      style={{ y: canHover && !reduceMotion ? parallaxY : 0 }}
    >
      <motion.div
        className="portrait-card"
        style={{ rotateX: springRotateX, rotateY: springRotateY, transformPerspective: 1100 }}
        onPointerMove={move}
        onPointerLeave={reset}
      >
        <Image
          src="/photo.webp"
          alt="Portrait of Yogeswar Reddy Kambagiri"
          width={800}
          height={800}
          priority
          sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 430px"
          className="portrait-image"
        />
        <span className="portrait-inner-highlight" aria-hidden="true" />
        <motion.span
          className="portrait-spotlight"
          aria-hidden="true"
          animate={{ opacity: spotlightVisible ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.18 }}
          style={{ x: springSpotlightX, y: springSpotlightY }}
        />
      </motion.div>
      <div className="portrait-pills">
        <span className="portrait-pill"><i aria-hidden="true" />{profile.statusLabel}</span>
        <span className="portrait-pill">{profile.portraitLocation}</span>
      </div>
    </motion.div>
  );
}
