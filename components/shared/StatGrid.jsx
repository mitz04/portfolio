import CountUp from "@/components/shared/CountUp";
import { workStats } from "@/lib/caseStudies";
import { cn } from "@/lib/utils";

/** StatGrid: the headline figures, shared by the homepage and /work. */
const StatGrid = ({ className }) => (
  <dl className={cn("grid grid-cols-2 gap-4 lg:grid-cols-4", className)}>
    {workStats.map((stat) => (
      <div key={stat.label} className="card flex flex-col-reverse justify-end p-5 md:p-6">
        <dt className="mt-1 text-sm leading-snug text-white/70">{stat.label}</dt>
        <dd className="font-display text-3xl font-semibold text-white md:text-4xl">
          <CountUp value={stat.value} suffix={stat.suffix} />
        </dd>
      </div>
    ))}
  </dl>
);

export default StatGrid;
