import Link from "next/link";
import { BsArrowRight, BsArrowUpRight, BsCheckLg } from "react-icons/bs";

import Reveal from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

const Highlight = ({ icon: Icon, title, text, href }) => (
  <li
    className={cn(
      "group relative flex gap-4 rounded-xl border border-line bg-white/[0.03] p-4 transition-colors duration-300",
      href && "hover:border-accent/50 hover:bg-accent/10"
    )}
  >
    <span
      aria-hidden
      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10 text-lg text-accent-soft"
    >
      <Icon />
    </span>
    <div className="min-w-0 flex-1">
      <h4 className="font-semibold">
        {href ? (
          <Link href={href} className="after:absolute after:inset-0 after:rounded-xl">
            {title}
          </Link>
        ) : (
          title
        )}
      </h4>
      <p className="mt-0.5 text-sm leading-relaxed text-white/70">{text}</p>
    </div>
    {href && (
      <BsArrowUpRight
        aria-hidden
        className="flex-shrink-0 text-sm text-accent-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    )}
  </li>
);

/** Timeline: roles, newest first. Current roles have a lit marker. */
const Timeline = ({ items }) => (
  <ol className="relative mx-auto max-w-5xl space-y-8 border-l border-accent/30 pl-7 md:pl-10">
    {items.map((item) => (
      <li key={item.role} className="relative">
        <span
          aria-hidden
          className={cn(
            "absolute -left-7 top-7 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-accent md:-left-10",
            item.current ? "bg-accent shadow-glow" : "bg-primary"
          )}
        />
        <Reveal className="card p-6 md:p-8">
          <p className="font-mono text-sm text-accent-soft">{item.period}</p>
          <h3 className="h3 mt-2">{item.role}</h3>
          {item.company && <p className="mt-1 font-medium text-accent-soft">{item.company}</p>}
          <p className="mt-3 leading-relaxed text-white/75">{item.summary}</p>
          {item.highlights && (
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {item.highlights.map((highlight) => (
                <Highlight key={highlight.title} {...highlight} />
              ))}
            </ul>
          )}
          {item.points && (
            <ul className="mt-4 flex flex-col gap-2 md:flex-row md:flex-wrap md:gap-x-7">
              {item.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-white/80">
                  <BsCheckLg aria-hidden className="mt-1 flex-shrink-0 text-emerald-400" />
                  {point}
                </li>
              ))}
            </ul>
          )}
          {item.link && (
            <Link
              href={item.link.href}
              className="group/link mt-3 inline-flex min-h-11 items-center gap-2 font-medium text-accent-soft transition-colors hover:text-white"
            >
              {item.link.label}
              <BsArrowRight aria-hidden className="transition-transform group-hover/link:translate-x-1" />
            </Link>
          )}
        </Reveal>
      </li>
    ))}
  </ol>
);

export default Timeline;
