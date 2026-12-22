import Link from "next/link";
import { notFound } from "next/navigation";
import { BsArrowLeft, BsArrowRight, BsCheckLg } from "react-icons/bs";
import { FiAlertTriangle } from "react-icons/fi";

import CTA from "@/components/shared/CTA";
import JsonLd from "@/components/shared/JsonLd";
import Section from "@/components/shared/Section";
import ProcessFlow from "@/components/work/ProcessFlow";
import Scene from "@/components/work/Scene";
import { caseBySlug, caseStudies } from "@/lib/caseStudies";
import { services } from "@/lib/services";
import { pageMetadata, siteUrl } from "@/lib/site";

export const dynamicParams = false;

export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export const generateMetadata = ({ params }) => {
  const study = caseBySlug[params.slug];
  if (!study) return {};
  return pageMetadata({ title: study.title, description: study.summary, path: `/work/${study.slug}` });
};

const CaseStudy = ({ params }) => {
  const study = caseBySlug[params.slug];
  if (!study) notFound();

  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  const service = services.find((s) => s.slug === study.service);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Work", item: `${siteUrl}/work` },
            { "@type": "ListItem", position: 2, name: study.title, item: `${siteUrl}/work/${study.slug}` },
          ],
        }}
      />

      <Section variant="accent" className="section-sm">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-white"
        >
          <BsArrowLeft aria-hidden />
          All work
        </Link>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="flex flex-wrap items-center gap-3 text-sm text-white/75">
              <span className="tag-accent">{study.category}</span>
              {study.client} · {study.year}
            </p>
            <h1 className="h2 mt-5">{study.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/75">{study.summary}</p>
            <p className="mt-7 font-display text-5xl font-semibold text-white">{study.metric.value}</p>
            <p className="mt-1 text-white/75">{study.metric.label}</p>
          </div>
          <div className="card overflow-hidden">
            <Scene name={study.slug} className="w-full" />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="h3">The situation</h2>
            <p className="mt-4 leading-relaxed text-white/75">{study.overview}</p>
            <h2 className="h3 mt-10">My role</h2>
            <p className="mt-4 leading-relaxed text-white/75">{study.role}</p>
          </div>
          <div>
            <h2 className="h3">What made it hard</h2>
            <ul className="mt-5 space-y-4">
              {study.challenge.map((item) => (
                <li key={item} className="flex gap-4 leading-relaxed text-white/80">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-soft"
                  >
                    <FiAlertTriangle />
                  </span>
                  <span className="pt-1.5">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14">
          <ProcessFlow {...study.flow} />
        </div>
      </Section>

      <Section variant="surface">
        <h2 className="h2">What I did</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {study.solution.map((item) => (
            <li key={item.title} className="card p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2 className="h2">How it turned out</h2>
            <ul className="mt-8 space-y-5">
              {study.results.map((item) => (
                <li key={item} className="flex gap-4 text-lg leading-relaxed text-white/85">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-emerald-400 text-sm text-primary"
                  >
                    <BsCheckLg />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h3">Tools</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {study.stack.map((tool) => (
                <li key={tool} className="tag px-4 py-2 text-sm text-white/80">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="card card-interactive group mt-16 grid items-center gap-6 overflow-hidden sm:grid-cols-[15rem_1fr_auto] sm:pr-8"
        >
          <Scene name={next.slug} className="w-full bg-surface-2" />
          <span className="px-6 sm:px-0">
            <span className="block text-sm text-white/70">Next case study</span>
            <span className="mt-1 block font-display text-xl font-semibold text-white transition-colors group-hover:text-accent-soft">
              {next.title}
            </span>
          </span>
          <BsArrowRight
            aria-hidden
            className="mx-6 mb-6 text-2xl text-accent transition-transform group-hover:translate-x-1 sm:m-0"
          />
        </Link>
      </Section>

      <CTA
        title="Need something like this?"
        description={service.description}
        primary={{ label: service.cta, href: "/contact" }}
        secondary={{ label: "About this service", href: `/services#${service.slug}` }}
      />
    </>
  );
};

export default CaseStudy;
