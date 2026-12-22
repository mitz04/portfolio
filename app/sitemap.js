import { caseStudies } from "@/lib/caseStudies";
import { siteUrl } from "@/lib/site";

export default function sitemap() {
  const pages = ["", "/work", "/services", "/resume", "/contact"];
  const studies = caseStudies.map(({ slug }) => `/work/${slug}`);
  return [...pages, ...studies].map((path) => ({ url: `${siteUrl}${path}` }));
}
