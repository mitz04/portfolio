"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { FiDownload } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import Photo from "@/components/Photo";
import Social from "@/components/Social";
import Section from "@/components/shared/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import CTA from "@/components/shared/CTA";
import DeployFlow from "@/components/shared/DeployFlow";
import StatGrid from "@/components/shared/StatGrid";
import CaseCard, { caseCardClass } from "@/components/work/CaseCard";
import ProjectGallery from "@/components/work/ProjectGallery";
import { GlowOrb, DotGrid } from "@/components/shared/Decorations";
import { caseStudies } from "@/lib/caseStudies";
import { serviceIcons } from "@/lib/icons";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { skills } from "@/lib/skills";
import { cn } from "@/lib/utils";

// Three jobs of different kinds; the first gets the wide card.
const featured = ["store-migration", "malware-scanning", "subscription-store"].map((slug) =>
  caseStudies.find((study) => study.slug === slug)
);
const freelance = projects.filter((project) => project.type.startsWith("WordPress")).slice(0, 3);

const Home = () => {
  return (
    <>
      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden">
        {/* Layered background: radial accent glow + faint grid + ambient orbs */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-radial-accent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid [background-size:64px_64px] opacity-[0.4] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <DotGrid className="text-white/[0.04] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <GlowOrb className="left-[-8%] top-[8%] h-[380px] w-[380px] bg-accent/15" />
        <GlowOrb className="bottom-[6%] right-[-6%] h-[420px] w-[420px] bg-accent/10" />

        <div className="container relative z-10">
          <div className="flex min-h-[calc(100svh-96px)] flex-col items-center justify-center gap-10 py-16 lg:flex-row lg:justify-between lg:gap-12 lg:py-0">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="order-2 max-w-2xl text-center lg:order-none lg:text-left"
            >
              {/* Availability status pill */}
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to full-time and freelance work
              </span>

              <span className="eyebrow flex justify-center lg:justify-start">
                WordPress &amp; WooCommerce Developer
              </span>

              <h1 className="h1 mt-5">
                Hello, I&apos;m <br />
                <span className="relative text-accent">
                  Mitz Mia Castillo
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.9, delay: 0.9, ease: "easeOut" }}
                    className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-accent/40"
                  />
                </span>
              </h1>

              <p className="mx-auto mb-10 mt-9 max-w-[600px] text-base leading-relaxed text-white/70 md:text-lg lg:mx-0">
                I keep live WooCommerce stores updated, secure and easy to buy
                from. The best result is that customers never notice anything
                changed.
              </p>

              {/* CTAs + socials */}
              <div className="flex flex-col items-center gap-8 lg:flex-row">
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button asChild size="lg">
                    <Link href="/work">View my work</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href="/assets/Mitz.pdf" download="Mitz_Castillo_CV.pdf">
                      Download CV
                      <FiDownload aria-hidden />
                    </a>
                  </Button>
                </div>

                <Social
                  containerStyles="flex gap-3"
                  iconStyles="flex h-11 w-11 items-center justify-center rounded-full border border-line text-white/70 transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                />
              </div>
            </motion.div>

            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="order-1 lg:order-none"
            >
              <Photo />
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
        >
          <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
            <span
              className="sc-float mt-1.5 h-1.5 w-1 rounded-full bg-accent"
              style={{ animationDuration: "1.8s" }}
            />
          </div>
        </motion.div>
      </section>

      {/* ===================== FIGURES + SERVICES ===================== */}
      <Section variant="surface">
        <StatGrid />
        <SectionHeading
          title="What I can help with"
          subtitle="Pick one to see what it covers."
          className="mb-10 mt-20 lg:mt-24"
        />
        <Reveal>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {services.map((service) => {
              const Icon = serviceIcons[service.slug];
              return (
                <li key={service.slug} className="card card-interactive group p-4 sm:p-5 md:p-6">
                  <span
                    aria-hidden
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-2xl text-accent-soft transition-colors duration-300 group-hover:bg-accent group-hover:text-primary"
                  >
                    <Icon />
                  </span>
                  <h3 className="mt-4 text-[0.9375rem] font-semibold sm:text-base md:text-lg">
                    <Link
                      href={`/services#${service.slug}`}
                      className="after:absolute after:inset-0 after:rounded-2xl"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 hidden text-sm leading-relaxed text-white/70 md:block">
                    {service.benefit}
                  </p>
                </li>
              );
            })}
            <li className="card-interactive group relative flex flex-col justify-between rounded-2xl border border-accent/40 bg-accent/10 p-4 transition-all sm:p-5 duration-300 md:p-6">
              <span
                aria-hidden
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-2xl text-primary"
              >
                <BsArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <Link
                href="/services"
                className="mt-4 font-display text-base font-semibold text-white after:absolute after:inset-0 after:rounded-2xl md:text-lg"
              >
                See all services
              </Link>
            </li>
          </ul>
        </Reveal>
      </Section>

      {/* ===================== FEATURED WORK ===================== */}
      <Section>
        <SectionHeading
          title="Recent work on live stores"
          subtitle="Real projects, with the clients kept anonymous."
          className="mb-12"
        />
        <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {featured.map((study, i) => (
            <li
              key={study.slug}
              className={cn(caseCardClass, i === 0 && "md:col-span-2 lg:flex-row")}
            >
              <CaseCard study={study} wide={i === 0} />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/work">All case studies</Link>
          </Button>
        </div>
      </Section>

      {/* ===================== FREELANCE ===================== */}
      <Section variant="surface">
        <SectionHeading
          title="Built for freelance clients"
          subtitle="WordPress builds and redesigns."
          className="mb-12"
        />
        <ProjectGallery projects={freelance} />
      </Section>

      {/* ===================== WORKFLOW + TOOLS ===================== */}
      <Section>
        <SectionHeading title="How my code goes live" className="mb-12" />
        <DeployFlow />
        <SectionHeading title="Tools I work with" className="mb-10 mt-20 lg:mt-24" />
        <Reveal>
          <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
            {skills.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="group flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-medium text-white/80 transition-colors duration-300 hover:border-accent/50 hover:text-white"
              >
                <Icon aria-hidden className="text-xl text-accent-soft" />
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* ===================== CTA ===================== */}
      <CTA
        title="Hiring, or need a hand with a store?"
        description="I am open to full-time roles and freelance projects. Tell me what you are working on."
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "See my resume", href: "/resume" }}
      />
    </>
  );
};

export default Home;
