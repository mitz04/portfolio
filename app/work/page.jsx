import Image from "next/image";

import CTA from "@/components/shared/CTA";
import Section from "@/components/shared/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import StatGrid from "@/components/shared/StatGrid";
import CaseGrid from "@/components/work/CaseGrid";
import Journey from "@/components/work/Journey";
import ProjectGallery from "@/components/work/ProjectGallery";
import { caseStudies } from "@/lib/caseStudies";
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
      <StatGrid className="mt-12" />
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
