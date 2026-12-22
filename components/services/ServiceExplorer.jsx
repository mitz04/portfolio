"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as Tabs from "@radix-ui/react-tabs";
import { BsArrowRight, BsCheckLg } from "react-icons/bs";

import { Button } from "@/components/ui/button";
import Scene from "@/components/work/Scene";
import { serviceIcons, serviceScenes } from "@/lib/icons";

/**
 * ServiceExplorer: pick a service, see what it covers. Every panel stays in the
 * HTML for search engines, and /services#slug opens the matching one.
 */
const ServiceExplorer = ({ services, caseTitles }) => {
  const [active, setActive] = useState(services[0].slug);
  const ref = useRef(null);

  useEffect(() => {
    const openFromHash = () => {
      const slug = window.location.hash.slice(1);
      if (!services.some((s) => s.slug === slug)) return;
      setActive(slug);
      requestAnimationFrame(() => {
        ref.current?.scrollIntoView();
        document.getElementById(`tab-${slug}`)?.scrollIntoView({ block: "nearest", inline: "center" });
      });
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [services]);

  const change = (slug) => {
    setActive(slug);
    window.history.replaceState(null, "", `#${slug}`);
  };

  return (
    <Tabs.Root
      ref={ref}
      value={active}
      onValueChange={change}
      className="grid scroll-mt-28 gap-6 lg:grid-cols-[20rem_1fr] lg:gap-8"
    >
      <Tabs.List
        aria-label="Services"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:p-0 lg:flex-col lg:flex-nowrap"
      >
        {services.map((service) => {
          const Icon = serviceIcons[service.slug];
          return (
            <Tabs.Trigger
              key={service.slug}
              id={`tab-${service.slug}`}
              value={service.slug}
              className="group flex min-h-12 flex-shrink-0 items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-left font-medium text-white/75 transition-colors hover:border-accent/50 hover:text-white data-[state=active]:border-accent data-[state=active]:bg-accent data-[state=active]:text-primary lg:flex-1"
            >
              <Icon
                aria-hidden
                className="flex-shrink-0 text-xl text-accent-soft group-data-[state=active]:text-primary"
              />
              <span className="whitespace-nowrap lg:whitespace-normal">{service.title}</span>
            </Tabs.Trigger>
          );
        })}
      </Tabs.List>

      {services.map((service) => (
        <Tabs.Content
          key={service.slug}
          value={service.slug}
          forceMount
          className="card overflow-hidden data-[state=inactive]:hidden data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:duration-300"
        >
          <div className="bg-gradient-to-br from-accent/15 via-surface-2 to-surface">
            <Scene name={serviceScenes[service.slug]} className="mx-auto w-full max-w-xl" />
          </div>
          <div className="grid gap-8 p-6 md:grid-cols-2 md:p-8">
            <div className="flex flex-col items-start">
              <h3 className="h3">{service.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/85">{service.problem}</p>
              <p className="mt-3 leading-relaxed text-white/70">{service.description}</p>
              <Button asChild className="mt-6">
                <Link href="/contact">{service.cta}</Link>
              </Button>
            </div>
            <div>
              <h4 className="font-semibold">What you get</h4>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-white/80">
                    <BsCheckLg aria-hidden className="mt-1.5 flex-shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <h4 className="mt-7 font-semibold">See it in practice</h4>
              <ul className="mt-2">
                {service.proof.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/work/${slug}`}
                      className="group/link inline-flex min-h-11 items-center gap-2 text-accent-soft transition-colors hover:text-white"
                    >
                      {caseTitles[slug]}
                      <BsArrowRight
                        aria-hidden
                        className="flex-shrink-0 transition-transform group-hover/link:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
};

export default ServiceExplorer;
