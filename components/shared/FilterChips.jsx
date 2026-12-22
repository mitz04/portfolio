import { cn } from "@/lib/utils";

const FilterChips = ({ label, options, active, onChange, className }) => (
  <div role="group" aria-label={label} className={cn("flex flex-wrap justify-center gap-2.5", className)}>
    {options.map((option) => (
      <button
        key={option}
        type="button"
        onClick={() => onChange(option)}
        aria-pressed={option === active}
        className={cn(
          "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
          option === active
            ? "border-accent bg-accent text-primary"
            : "border-line bg-white/[0.03] text-white/70 hover:border-accent/50 hover:text-white"
        )}
      >
        {option}
      </button>
    ))}
  </div>
);

export default FilterChips;
