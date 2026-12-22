"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import FilterChips from "@/components/shared/FilterChips";
import CaseCard, { caseCardClass } from "@/components/work/CaseCard";

/** CaseGrid: filterable case studies, each opening its own page. */
const CaseGrid = ({ studies }) => {
  const [active, setActive] = useState("All");
  const options = ["All", ...new Set(studies.map((s) => s.category))];
  const visible = active === "All" ? studies : studies.filter((s) => s.category === active);

  return (
    <>
      <FilterChips label="Filter case studies" options={options} active={active} onChange={setActive} className="mb-10" />
      <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((study) => (
            <motion.li
              key={study.slug}
              id={study.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className={`${caseCardClass} scroll-mt-28`}
            >
              <CaseCard study={study} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
};

export default CaseGrid;
