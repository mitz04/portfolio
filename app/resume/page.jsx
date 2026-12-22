import Image from "next/image";
import Link from "next/link";
import { FaBriefcase, FaGlobe, FaGraduationCap, FaMapMarkerAlt } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";

import { Button } from "@/components/ui/button";
import CTA from "@/components/shared/CTA";
import Reveal from "@/components/shared/Reveal";
import Section from "@/components/shared/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import SkillExplorer from "@/components/resume/SkillExplorer";
import Timeline from "@/components/resume/Timeline";
import { about, education, experience } from "@/lib/resume";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Resume",
  description:
    "Experience, education and tools of Mitz Mia Castillo, WordPress and WooCommerce developer in Davao City, Philippines.",
  path: "/resume",
});

const facts = [
  { icon: FaBriefcase, label: "Experience", value: "4+ years" },
  { icon: FaMapMarkerAlt, label: "Based in", value: site.location },
  { icon: FaGlobe, label: "Languages", value: "English, Filipino" },
];

const Resume = () => (
  <>
    <Section variant="accent" className="section-sm">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <h1 className="h1">
            About <span className="text-accent">me</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{about}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <a href="/assets/Mitz.pdf" download="Mitz_Castillo_CV.pdf">
                Download CV
                <FiDownload aria-hidden />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Get in touch</Link>
            </Button>
          </div>
        </div>
        <Image
          src="/assets/illustrations/online-resume.svg"
          alt=""
          width={931}
          height={633}
          priority
          unoptimized
          className="mx-auto w-full max-w-sm lg:max-w-lg"
        />
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-3">
        {facts.map(({ icon: Icon, label, value }) => (
          <li key={label} className="card flex items-center gap-4 p-5">
            <span
              aria-hidden
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-xl text-accent-soft"
            >
              <Icon />
            </span>
            <div>
              <p className="text-sm text-white/70">{label}</p>
              <p className="font-semibold text-white">{value}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>

    <Section id="experience">
      <SectionHeading title="Experience" subtitle="Pick a highlight to open the project behind it." className="mb-12" />
      <Timeline items={experience} />
    </Section>

    <Section id="tools" variant="surface">
      <SectionHeading title="Tools and levels" className="mb-8" />
      <SkillExplorer />
    </Section>

    <Section id="education" className="section-sm">
      <SectionHeading title="Education" className="mb-10" />
      <Reveal className="card mx-auto flex max-w-3xl flex-col gap-6 p-6 sm:flex-row md:p-8">
        <span
          aria-hidden
          className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-3xl text-accent-soft"
        >
          <FaGraduationCap />
        </span>
        <div>
          <p className="font-mono text-sm text-accent-soft">{education.period}</p>
          <h3 className="h3 mt-2">{education.degree}</h3>
          <p className="mt-1 font-medium text-accent-soft">{education.school}</p>
          <ul className="mt-4 space-y-1.5 text-white/75">
            {education.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>

    <CTA
      title="Think I could fit your team?"
      description="I am open to full-time roles and freelance projects."
      primary={{ label: "Get in touch", href: "/contact" }}
      secondary={{ label: "See my work", href: "/work" }}
    />
  </>
);

export default Resume;
