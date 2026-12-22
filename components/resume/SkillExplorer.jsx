"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import FilterChips from "@/components/shared/FilterChips";
import { levels, skills } from "@/lib/skills";
import { cn } from "@/lib/utils";

const groups = ["All", ...new Set(skills.map((s) => s.group))];

/** SkillExplorer: tools with a four-step level bar, filtered by area. */
const SkillExplorer = () => {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? skills : skills.filter((s) => s.group === active);

  return (
    <>
      <FilterChips label="Filter tools" options={groups} active={active} onChange={setActive} className="mb-10" />
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map(({ name, icon: Icon, group, level }) => {
            const filled = levels.length - levels.indexOf(level);
            return (
              <motion.li
                key={name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="card group p-3 sm:p-5 lg:p-4 xl:p-5"
              >
                <div className="flex items-center gap-2 sm:block">
                  <Icon
                    aria-hidden
                    className="flex-shrink-0 text-xl text-white/80 transition-colors duration-300 group-hover:text-accent sm:text-3xl"
                  />
                  <p className="text-[0.8125rem] font-medium text-white sm:mt-4 sm:text-base lg:text-sm xl:text-base">{name}</p>
                </div>
                {level && <span aria-hidden className="mt-2 flex gap-1">
                  {levels.map((l, i) => (
                    <span key={l} className={cn("h-1.5 flex-1 rounded-full", i < filled ? "bg-accent" : "bg-white/10")} />
                  ))}
                </span>}
                <p className="mt-2 text-xs text-white/65 sm:text-sm">{level ?? group}</p>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </>
  );
};

export default SkillExplorer;
