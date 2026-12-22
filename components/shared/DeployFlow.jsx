import { Fragment } from "react";
import { FiServer, FiTerminal } from "react-icons/fi";
import { SiAnthropic, SiBitbucket, SiGit } from "react-icons/si";

import Reveal from "@/components/shared/Reveal";

const steps = [
  { icon: SiAnthropic, title: "Claude", text: "Helps me write the code" },
  { icon: SiGit, title: "Git", text: "Tracks every change" },
  { icon: SiBitbucket, title: "Bitbucket Pipelines", text: "Runs the deployment" },
  { icon: FiServer, title: "Kinsta", text: "Hosts the site" },
  { icon: FiTerminal, title: "SSH and WP-CLI", text: "Handle work on the server" },
];

/** Dotted link between steps: vertical on phones, horizontal from lg. */
const Link = () => (
  <li aria-hidden className="flex justify-center lg:mt-8 lg:block lg:w-8 lg:flex-shrink-0 xl:w-14">
    <svg viewBox="0 0 2 28" className="h-7 w-0.5 lg:hidden">
      <path className="sc-flow" d="M1 0V28" stroke="#8488f0" strokeWidth="2" strokeLinecap="round" />
    </svg>
    <svg viewBox="0 0 56 2" preserveAspectRatio="none" className="hidden h-0.5 w-full lg:block">
      <path className="sc-flow" d="M0 1H56" stroke="#8488f0" strokeWidth="2" strokeLinecap="round" />
    </svg>
  </li>
);

/** DeployFlow: the tools a change passes through on its way to a live site. */
const DeployFlow = () => (
  <Reveal>
    <ol className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-2">
      {steps.map(({ icon: Icon, title, text }, i) => (
        <Fragment key={title}>
          {i > 0 && <Link />}
          <li className="group flex flex-col items-center text-center lg:flex-1">
            <span
              aria-hidden
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/40 bg-accent/10 text-3xl text-accent-soft transition-colors duration-300 group-hover:bg-accent group-hover:text-primary"
            >
              <Icon />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/70">{text}</p>
          </li>
        </Fragment>
      ))}
    </ol>
  </Reveal>
);

export default DeployFlow;
