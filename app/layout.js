import localFont from "next/font/local";
import "./globals.css";

// components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Noise } from "@/components/shared/Decorations";
import JsonLd from "@/components/shared/JsonLd";
import { site, siteUrl } from "@/lib/site";
// Page-switch transitions disabled per request — kept for easy re-enable:
// import PageTransition from "@/components/PageTransition";
// import StairTransition from "@/components/StairTransition";

/* Font pairing (self-hosted variable fonts from @fontsource-variable, loaded via
   next/font/local so the build never fetches from Google Fonts — that fetch
   broke Vercel builds when Google returned font URLs next/font couldn't parse):
   - Inter           → body text (high readability for long paragraphs)
   - Space Grotesk   → headings (modern, geometric, distinctive)
   - JetBrains Mono  → eyebrows, tags, numbers (developer accent) */
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: site.description,
    siteName: site.name,
    type: "website",
    images: ["/opengraph-image.png"],
  },
  twitter: { card: "summary_large_image" },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  url: siteUrl,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Davao City", addressCountry: "PH" },
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      >
        {/* Skip link for keyboard / screen-reader users */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-medium focus:text-primary"
        >
          Skip to content
        </a>

        {/* Subtle film-grain texture over the whole page */}
        <Noise />

        <JsonLd data={personSchema} />
        <Header />
        {/* <StairTransition /> */}

        {/* Transition removed: render children directly. To re-enable the
            page-switch animation, wrap with <PageTransition>{children}</PageTransition>
            and uncomment <StairTransition /> above + the imports. */}
        <main id="main">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
