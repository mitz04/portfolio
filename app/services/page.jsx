import Image from "next/image";
import Link from "next/link";
import { FiCheckCircle, FiCopy, FiSearch, FiUploadCloud } from "react-icons/fi";

import ServiceExplorer from "@/components/services/ServiceExplorer";
import CTA from "@/components/shared/CTA";
import JsonLd from "@/components/shared/JsonLd";
import Reveal from "@/components/shared/Reveal";
import Section from "@/components/shared/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { caseStudies } from "@/lib/caseStudies";
import { smallJobIcons } from "@/lib/icons";
import { services, smallJobs, workProcess } from "@/lib/services";
import { pageMetadata, site, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "WordPress & WooCommerce Services",
  description:
    "Care plans, migrations, malware removal, checkout speed, integrations, redesigns and headless support for WooCommerce.",
  path: "/services",
});

const caseTitles = Object.fromEntries(caseStudies.map((c) => [c.slug, c.title]));
const processIcons = [FiSearch, FiCopy, FiUploadCloud, FiCheckCircle];

const Services = () => (
  <>
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: services.map((service, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            url: `${siteUrl}/services#${service.slug}`,
            provider: { "@type": "Person", name: site.name },
          },
        })),
      }}
    />

    <Section variant="accent" className="section-sm">
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <h1 className="h1">
            WooCommerce work, <span className="text-accent">done safely</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            I build, move, secure and look after WordPress and WooCommerce stores. Each service here
            links to a real project.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">Get in touch</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/work">See case studies</Link>
            </Button>
          </div>
        </div>
        <Image
          src="/assets/illustrations/maintenance.svg"
          alt=""
          width={800}
          height={661}
          priority
          unoptimized
          className="mx-auto w-full max-w-xs lg:max-w-md"
        />
      </div>
    </Section>

    <Section>
      <SectionHeading title="What do you need?" subtitle="Pick a service to see what it covers." className="mb-10" />
      <ServiceExplorer services={services} caseTitles={caseTitles} />
    </Section>

    <Section variant="surface">
      <SectionHeading
        title="Every change is rehearsed first"
        subtitle="Your store keeps taking orders while I work on it."
        className="mb-14"
      />
      <Reveal>
        <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-accent/40 lg:block" />
          {workProcess.map((step, i) => {
            const Icon = processIcons[i];
            return (
              <li key={step.title} className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
                <span
                  aria-hidden
                  className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-accent text-2xl text-primary"
                >
                  <Icon />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 max-w-xs text-sm leading-relaxed text-white/70">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </Section>

    <Section>
      <SectionHeading title="Smaller jobs" subtitle="One-off fixes are welcome too." className="mb-10" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {smallJobs.map((job, i) => {
          const Icon = smallJobIcons[i];
          return (
            <li key={job} className="card flex items-center gap-4 p-4 text-sm font-medium text-white/85">
              <Icon aria-hidden className="flex-shrink-0 text-xl text-accent-soft" />
              {job}
            </li>
          );
        })}
      </ul>
    </Section>

    <CTA
      title="Not sure which one you need?"
      description="Describe what you are seeing, in your own words. I will tell you where I would start."
      primary={{ label: "Ask a question", href: "/contact" }}
      secondary={{ label: "See case studies", href: "/work" }}
    />
  </>
);

export default Services;
