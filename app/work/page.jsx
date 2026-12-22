import Image from "next/image";

import CountUp from "@/components/shared/CountUp";
import CTA from "@/components/shared/CTA";
import Section from "@/components/shared/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import CaseGrid from "@/components/work/CaseGrid";
import Journey from "@/components/work/Journey";
import ProjectGallery from "@/components/work/ProjectGallery";
import { caseStudies, workStats } from "@/lib/caseStudies";
import { projects } from "@/lib/projects";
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
      <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {workStats.map((stat) => (
          <div key={stat.label} className="card flex flex-col-reverse justify-end p-5 md:p-6">
            <dt className="mt-1 text-sm leading-snug text-white/70">{stat.label}</dt>
            <dd className="font-display text-3xl font-semibold text-white md:text-4xl">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>

    <Section id="case-studies">
      <SectionHeading
        title="Client case studies"
        subtitle="Real projects, with the clients kept anonymous. Pick one to see how it went."
        className="mb-8"
      />
      <CaseGrid studies={cards} />
    </Section>

    <Section variant="surface">
      <SectionHeading title="How the work has grown" className="mb-14" />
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
