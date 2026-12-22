"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { skills } from "@/lib/data";

const categoryLabels: Record<string, string> = {
  "Languages and backend": "Languages and backend",
  "GenAI and ML": "GenAI and ML",
  "Data, cloud and DevOps": "Data / Cloud / DevOps",
};

const categories = Object.keys(skills);
type Filter = "All" | (typeof categories)[number];

export function SkillsFilter() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduceMotion = useReducedMotion();
  const visibleSkills = Object.entries(skills)
    .filter(([category]) => filter === "All" || category === filter)
    .flatMap(([category, items]) => items.map((name) => ({ category, name })));

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
        {(["All", ...categories] as Filter[]).map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-chip ${filter === category ? "filter-chip-active" : ""}`}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category === "All" ? "All" : categoryLabels[category]}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{visibleSkills.length} skills shown</p>
      <motion.ul layout className="flex flex-wrap gap-2" aria-label="Skills">
        <AnimatePresence initial={false} mode="popLayout">
          {visibleSkills.map(({ category, name }, index) => (
            <motion.li
              layout
              key={`${category}-${name}`}
              initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.94 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, delay: reduceMotion ? 0 : index * 0.035, ease: [0.22, 1, 0.36, 1] }}
              className="skill-pill"
            >
              {name}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
