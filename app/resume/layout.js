import { pageMetadata } from "@/lib/site";

// The resume page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Resume",
  description:
    "Experience, education and tools of Mitz Mia Castillo, WordPress and WooCommerce developer in Davao City, Philippines.",
  path: "/resume",
});

export default function ResumeLayout({ children }) {
  return children;
}
