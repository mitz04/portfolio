import { FiCreditCard, FiGlobe, FiServer, FiShoppingCart, FiTool } from "react-icons/fi";

import Reveal from "@/components/shared/Reveal";

// `tasks`: main ClickUp tasks assigned to me and closed that year, subtasks excluded (counted 22 December 2026).
const stops = [
  { year: "2022", tasks: 166, icon: FiTool, title: "Joined in July", text: "Store updates, fixes and day-to-day support for client sites." },
  { year: "2023", tasks: 287, icon: FiShoppingCart, title: "Checkout and orders", text: "A new checkout, order syncs and gift cards." },
  { year: "2024", tasks: 326, icon: FiCreditCard, title: "Payments and merges", text: "Card payments, courier updates and joined-up stores." },
  { year: "2025", tasks: 447, icon: FiGlobe, title: "New storefronts", text: "Checkout and account pages, and freelance work begins." },
  { year: "2026", tasks: 539, icon: FiServer, title: "Bigger projects", text: "Migrations, security, redesigns and headless." },
];
const most = Math.max(...stops.map((stop) => stop.tasks));

/** Journey: how the work has grown, year by year. */
const Journey = () => (
  <Reveal as="div">
    <ol className="relative grid gap-8 md:grid-cols-5 md:gap-5">
      <span
        aria-hidden
        className="absolute bottom-6 left-6 top-6 w-px bg-accent/40 md:bottom-auto md:left-[10%] md:right-[10%] md:top-6 md:h-px md:w-auto"
      />
      {stops.map(({ year, tasks, icon: Icon, title, text }) => (
        <li key={year} className="relative flex gap-5 md:flex-col md:items-center md:gap-4 md:text-center">
          <span
            aria-hidden
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-accent/50 bg-surface-2 text-lg text-accent-soft"
          >
            <Icon />
          </span>
          <div className="flex-1">
            <p className="font-mono text-sm text-accent-soft">{year}</p>
            <h3 className="mt-0.5 text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/70">{text}</p>
            <p className="mt-3 text-sm font-medium text-white/85">{tasks} tasks</p>
            <span aria-hidden className="mt-2 block h-1.5 max-w-[10rem] overflow-hidden rounded-full bg-white/10 md:mx-auto">
              <span className="block h-full rounded-full bg-accent" style={{ width: `${(tasks / most) * 100}%` }} />
            </span>
          </div>
        </li>
      ))}
    </ol>
  </Reveal>
);

export default Journey;
