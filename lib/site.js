/**
 * Site-wide settings. Change these here, not in the pages.
 */

export const AGENCY = "Blaze Commerce";

export const site = {
  name: "Mitz Mia Castillo",
  role: "WordPress & WooCommerce Developer",
  description:
    "WordPress and WooCommerce developer for live stores: care plans, migrations, malware recovery, checkout speed, integrations and redesigns.",
  email: "cmitzmia@gmail.com",
  phone: "+63 948 347 4194",
  phoneHref: "tel:+639483474194",
  whatsapp: "639483474194",
  location: "Davao City, Philippines",
  github: "https://github.com/mitz04",
  linkedin: "https://www.linkedin.com/in/mitz-mia-castillo-8919b817b/",
};

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time. Set
// NEXT_PUBLIC_SITE_URL to override it, e.g. for a custom domain.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/** Per-page metadata with a matching canonical and Open Graph block. */
export const pageMetadata = ({ title, description, path }) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `${title} | ${site.name}`,
    description,
    url: path,
    siteName: site.name,
    type: "website",
    images: ["/opengraph-image.png"],
  },
});
