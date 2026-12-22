import { FiBox, FiGlobe, FiLink, FiServer, FiTool } from "react-icons/fi";

import Reveal from "@/components/shared/Reveal";

const stops = [
  { year: "2022", icon: FiTool, title: "Joined Blaze Commerce", text: "Store updates, fixes and support." },
  { year: "2023", icon: FiLink, title: "Integrations", text: "Stock, courier and CRM connections." },
  { year: "2024", icon: FiBox, title: "Store merge", text: "Two regional stores brought together." },
  { year: "2025", icon: FiGlobe, title: "Freelance work", text: "WordPress sites built from Figma." },
  { year: "2026", icon: FiServer, title: "Bigger projects", text: "Migrations, security, redesigns and headless." },
];

/** Journey: how the work has grown, year by year. */
const Journey = () => (
  <Reveal as="div">
    <ol className="relative grid gap-8 md:grid-cols-5 md:gap-5">
      <span
        aria-hidden
        className="absolute bottom-6 left-6 top-6 w-px bg-accent/40 md:bottom-auto md:left-[10%] md:right-[10%] md:top-6 md:h-px md:w-auto"
      />
      {stops.map(({ year, icon: Icon, title, text }) => (
        <li key={year} className="relative flex gap-5 md:flex-col md:items-center md:gap-4 md:text-center">
          <span
            aria-hidden
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-accent/50 bg-surface-2 text-lg text-accent-soft"
          >
            <Icon />
          </span>
          <div>
            <p className="font-mono text-sm text-accent-soft">{year}</p>
            <h3 className="mt-0.5 text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/70">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  </Reveal>
);

export default Journey;
