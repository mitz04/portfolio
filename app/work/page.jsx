import Image from "next/image";
import {
  FiCreditCard,
  FiDatabase,
  FiEdit3,
  FiFileText,
  FiGlobe,
  FiPercent,
  FiSearch,
  FiShield,
  FiSun,
  FiUserX,
} from "react-icons/fi";

import CTA from "@/components/shared/CTA";
import Section from "@/components/shared/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import StatGrid from "@/components/shared/StatGrid";
import CaseGrid from "@/components/work/CaseGrid";
import Journey from "@/components/work/Journey";
import ProjectGallery from "@/components/work/ProjectGallery";
import { caseStudies } from "@/lib/caseStudies";
import { alsoDelivered, projects } from "@/lib/projects";
import { AGENCY, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "WooCommerce Case Studies",
  description:
    "WooCommerce migrations, security clean-ups, integrations and redesigns on live stores, plus freelance WordPress builds.",
  path: "/work",
});

const cards = caseStudies.map(({ slug, category, client, year, title, summary }) => ({
  slug,
  category,
  client,
  year,
  title,
  summary,
}));

// Newest first.
const smallerJobs = [
  { id: "catalogue-ops", icon: FiDatabase },
  { id: "static-pages", icon: FiFileText },
  { id: "checkout-rebuilds", icon: FiCreditCard },
  { id: "structured-data", icon: FiSearch },
  { id: "security-updates", icon: FiShield },
  { id: "store-merge", icon: FiGlobe },
  { id: "blog-merge", icon: FiEdit3 },
  { id: "stockist-invoices", icon: FiPercent },
  { id: "fraud-protection", icon: FiUserX },
  { id: "garden-refresh", icon: FiSun },
].map((job) => ({ ...job, ...alsoDelivered.find(({ id }) => id === job.id) }));

const Work = () => (
  <>
    <Section variant="accent" className="section-sm">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <h1 className="h1">
            Stores that keep <span className="text-accent">selling</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Migrations, security, integrations and redesigns on live WooCommerce stores, delivered
            as a developer at {AGENCY}.
          </p>
        </div>
        <Image
          src="/assets/illustrations/proud-coder.svg"
          alt=""
          width={797}
          height={508}
          priority
          unoptimized
          className="mx-auto w-full max-w-sm lg:max-w-lg"
        />
      </div>
      <StatGrid className="mt-12" />
    </Section>

    <Section id="case-studies">
      <SectionHeading
        title="Client case studies"
        subtitle="Real projects, with the clients kept anonymous. Pick one to see how it went."
        className="mb-8"
      />
      <CaseGrid studies={cards} />
      <h3 className="h3 mt-16 text-center">Smaller store jobs</h3>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
        {smallerJobs.map(({ id, icon: Icon, title, text, year }) => (
          <li key={id} id={id} className="card flex scroll-mt-28 gap-5 p-6 md:p-7">
            <span
              aria-hidden
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-2xl text-accent-soft"
            >
              <Icon />
            </span>
            <div>
              <p className="font-mono text-sm text-accent-soft">{year}</p>
              <h4 className="mt-1 text-lg font-semibold">{title}</h4>
              <p className="mt-1 leading-relaxed text-white/70">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>

    <Section variant="surface">
      <SectionHeading
        title="How the work has grown"
        subtitle="Tasks completed at Blaze Commerce each year, with 2,500+ code commits since 2023."
        className="mb-14"
      />
      <Journey />
    </Section>

    <Section id="freelance">
      <SectionHeading
        title="Freelance and earlier work"
        subtitle="WordPress sites built from Figma, blog redesigns and a Laravel app."
        className="mb-12"
      />
      <ProjectGallery projects={projects} />
    </Section>

    <CTA
      title="Hiring, or have a similar problem?"
      description="I am open to full-time roles and freelance projects. Tell me about the team or the store."
      primary={{ label: "Get in touch", href: "/contact" }}
      secondary={{ label: "View services", href: "/services" }}
    />
  </>
);

export default Work;
