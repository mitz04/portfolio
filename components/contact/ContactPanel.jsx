"use client";

import { useEffect, useState } from "react";
import { BsArrowUpRight, BsCheckLg } from "react-icons/bs";
import { FaEnvelope, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { FiCopy } from "react-icons/fi";

import FilterChips from "@/components/shared/FilterChips";
import { site } from "@/lib/site";

/** Each topic sets the email subject, the WhatsApp opener and the checklist. */
const topics = {
  "Full-time role": {
    opener: "Hi Mitz, I would like to talk about a full-time role.",
    include: ["The role and the team", "Working hours and time zone", "A link to the job post"],
  },
  "Freelance project": {
    opener: "Hi Mitz, I would like to talk about a freelance project.",
    include: ["What you want built or changed", "Your site or Figma link", "When you need it"],
  },
  "Store problem": {
    opener: "Hi Mitz, I need help with a store problem.",
    include: ["A link to the store", "What you see, and when it started", "No passwords, please"],
  },
};

const ContactPanel = () => {
  const [topic, setTopic] = useState("Full-time role");
  const [copied, setCopied] = useState(false);
  const { opener, include } = topics[topic];

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      // Clipboard blocked: the address is still on screen to select.
    }
  };

  const channels = [
    {
      icon: FaEnvelope,
      title: "Email",
      value: site.email,
      href: `mailto:${site.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(`${opener}\n\n`)}`,
    },
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      value: site.phone,
      href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(opener)}`,
    },
    { icon: FaPhoneAlt, title: "Phone", value: site.phone, href: site.phoneHref },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-8">
      <div className="card p-6 md:p-8">
        <h2 className="h3">What is it about?</h2>
        <FilterChips
          label="What is it about?"
          options={Object.keys(topics)}
          active={topic}
          onChange={setTopic}
          className="mt-5 justify-start"
        />
        <h3 className="mt-8 font-semibold">Helpful to include</h3>
        <ul key={topic} aria-live="polite" className="mt-4 space-y-3 duration-300 animate-in fade-in-0">
          {include.map((item) => (
            <li key={item} className="flex gap-3 text-white/80">
              <BsCheckLg aria-hidden className="mt-1 flex-shrink-0 text-emerald-400" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <ul className="flex flex-col gap-4">
        {channels.map(({ icon: Icon, title, value, href }) => (
          <li key={title} className="card card-interactive group flex flex-1 items-center gap-4 p-5 md:gap-5 md:p-6">
            <span
              aria-hidden
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-xl text-accent-soft transition-colors group-hover:bg-accent group-hover:text-primary md:h-14 md:w-14 md:text-2xl"
            >
              <Icon />
            </span>
            <a href={href} className="min-w-0 flex-1 after:absolute after:inset-0 after:rounded-2xl">
              <span className="block text-sm text-white/70">{title}</span>
              <span className="block break-words font-semibold text-white md:text-lg">{value}</span>
            </a>
            {title === "Email" ? (
              <button
                type="button"
                onClick={copy}
                aria-label={copied ? "Email address copied" : "Copy email address"}
                className="relative z-10 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-line text-accent-soft transition-colors hover:border-accent hover:text-white"
              >
                {copied ? <BsCheckLg aria-hidden className="text-emerald-400" /> : <FiCopy aria-hidden />}
              </button>
            ) : (
              <BsArrowUpRight aria-hidden className="mr-3.5 flex-shrink-0 text-accent-soft" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContactPanel;
