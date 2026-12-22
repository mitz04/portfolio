"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BsArrowUpRight } from "react-icons/bs";

import FilterChips from "@/components/shared/FilterChips";
import Scene from "@/components/work/Scene";

/** CaseGrid: filterable case studies, each opening its own page. */
const CaseGrid = ({ studies }) => {
  const [active, setActive] = useState("All");
  const options = ["All", ...new Set(studies.map((s) => s.category))];
  const visible = active === "All" ? studies : studies.filter((s) => s.category === active);

  return (
    <>
      <FilterChips label="Filter case studies" options={options} active={active} onChange={setActive} className="mb-10" />
      <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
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
              className="card card-interactive group flex scroll-mt-28 flex-col overflow-hidden"
            >
              <div className="relative border-b border-line bg-gradient-to-br from-accent/15 via-surface-2 to-surface">
                <Scene name={study.slug} className="w-full" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <p className="flex flex-wrap items-center gap-3 text-sm text-white/65">
                  <span className="tag-accent">{study.category}</span>
                  {study.client} · {study.year}
                </p>
                <h3 className="h3 mt-4">
                  <Link
                    href={`/work/${study.slug}`}
                    className="transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:text-accent-soft"
                  >
                    {study.title}
                  </Link>
                </h3>
                <p className="mt-2 leading-relaxed text-white/70">{study.summary}</p>
                <span
                  aria-hidden
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-accent-soft"
                >
                  See how it went
                  <BsArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
};

export default CaseGrid;
