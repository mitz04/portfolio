import { BsArrowUpRight } from "react-icons/bs";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

import Section from "@/components/shared/Section";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Email, call or WhatsApp Mitz Mia Castillo about a full-time role, a freelance project or a store problem.",
  path: "/contact",
});

const channels = [
  { icon: FaEnvelope, title: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: FaPhoneAlt, title: "Phone", value: site.phone, href: site.phoneHref },
  { icon: FaWhatsapp, title: "WhatsApp", value: site.phone, href: `https://wa.me/${site.whatsapp}` },
];

const Contact = () => (
  <Section variant="accent" className="lg:py-32">
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <h1 className="h1">
          Let&apos;s work <span className="text-accent">together</span>
        </h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">
          I am open to full-time roles and freelance projects. For a store problem, send the link and
          what you are seeing, but please leave out passwords.
        </p>
        <p className="mt-6 flex items-center gap-3 text-white/75">
          <FaMapMarkerAlt aria-hidden className="text-accent" />
          {site.location}
        </p>
      </div>
      <ul className="flex flex-col gap-5">
        {channels.map(({ icon: Icon, title, value, href }) => (
          <li key={title}>
            <a href={href} className="card card-interactive group flex items-center gap-5 p-5 md:p-6">
              <span
                aria-hidden
                className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-2xl text-accent transition-colors group-hover:bg-accent group-hover:text-primary"
              >
                <Icon />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-white/70">{title}</span>
                <span className="block break-words text-lg font-semibold text-white">{value}</span>
              </span>
              <BsArrowUpRight aria-hidden className="flex-shrink-0 text-accent" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

export default Contact;
