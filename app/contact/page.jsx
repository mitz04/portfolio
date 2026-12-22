import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";

import ContactPanel from "@/components/contact/ContactPanel";
import Section from "@/components/shared/Section";
import Social from "@/components/Social";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Email, call or WhatsApp Mitz Mia Castillo about a full-time role, a freelance project or a store problem.",
  path: "/contact",
});

const Contact = () => (
  <Section variant="accent" className="section-sm">
    <div className="mb-12 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div>
        <h1 className="h1">
          Let&apos;s work <span className="text-accent">together</span>
        </h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">
          I am open to full-time roles and freelance projects. Choose a topic, then message me
          whichever way suits you.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="flex items-center gap-3 text-white/75">
            <FaMapMarkerAlt aria-hidden className="text-accent" />
            {site.location} (GMT+8)
          </p>
          <Social
            containerStyles="flex gap-3"
            iconStyles="flex h-11 w-11 items-center justify-center rounded-full border border-line text-white/70 transition-colors hover:border-accent hover:text-accent"
          />
        </div>
      </div>
      <Image
        src="/assets/illustrations/new-message.svg"
        alt=""
        width={614}
        height={529}
        priority
        unoptimized
        className="mx-auto w-full max-w-[16rem] lg:max-w-sm"
      />
    </div>
    <ContactPanel />
  </Section>
);

export default Contact;
