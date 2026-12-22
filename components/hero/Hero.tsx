"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useRef } from "react";
import { links, profile } from "@/lib/data";
import { CursorGlow } from "./CursorGlow";
import { MagneticButton } from "./MagneticButton";
import { PortraitCard } from "./PortraitCard";

const reveal: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const } },
};

const sequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.12 } },
};

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      ref={heroRef}
      id="top"
      aria-labelledby="hero-title"
      className="hero-surface relative flex flex-col gap-8 overflow-hidden rounded-3xl px-1 py-8 sm:px-5 sm:py-12 lg:grid lg:min-h-[540px] lg:grid-cols-[1.05fr_.8fr] lg:items-center lg:gap-10 lg:px-10"
      variants={sequence}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? false : "visible"}
    >
      <CursorGlow targetRef={heroRef} />
      <motion.h1
        id="hero-title"
        variants={reveal}
        className="hero-headline order-2 text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:col-start-1 lg:row-start-1 lg:text-[3.55rem] lg:leading-[1.04]"
      >
        {profile.headline}
      </motion.h1>
      <motion.p
        variants={reveal}
        className="hero-subtitle order-3 max-w-xl text-base leading-7 text-mut sm:text-lg lg:col-start-1 lg:row-start-2"
      >
        {profile.summary}
      </motion.p>
      <motion.div
        variants={reveal}
        className="hero-actions order-4 flex flex-wrap items-center gap-2 lg:col-start-1 lg:row-start-3"
      >
        <MagneticButton href={links.resume} primary download>Download resume</MagneticButton>
        <MagneticButton href={links.github}>GitHub</MagneticButton>
        <MagneticButton href={links.linkedin}>LinkedIn</MagneticButton>
        <MagneticButton href={`mailto:${links.email}`}>Email</MagneticButton>
      </motion.div>
      <motion.div
        variants={reveal}
        className="hero-portrait order-first mx-auto w-[min(74vw,300px)] sm:w-[min(64vw,360px)] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:w-full lg:max-w-[430px]"
      >
        <PortraitCard />
      </motion.div>
    </motion.section>
  );
}
