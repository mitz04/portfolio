import Link from "next/link";
import { BsArrowUpRight } from "react-icons/bs";

import Scene from "@/components/work/Scene";
import { cn } from "@/lib/utils";

export const caseCardClass = "card card-interactive group flex flex-col overflow-hidden";

/** CaseCard: contents of one case-study card. Wrap it in an element with caseCardClass. */
const CaseCard = ({ study, wide = false }) => (
  <>
    <div
      className={cn(
        "relative flex items-center border-b border-line bg-gradient-to-br from-accent/15 via-surface-2 to-surface",
        wide && "lg:w-1/2 lg:flex-shrink-0 lg:border-b-0 lg:border-r"
      )}
    >
      <Scene name={study.slug} className="w-full" />
    </div>
    <div className={cn("flex flex-1 flex-col p-6 md:p-7", wide && "lg:justify-center lg:p-10")}>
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
        className={cn("inline-flex items-center gap-2 pt-5 text-sm font-medium text-accent-soft", !wide && "mt-auto")}
      >
        See how it went
        <BsArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </div>
  </>
);

export default CaseCard;
