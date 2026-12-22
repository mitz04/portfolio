import { FiCode, FiCpu, FiGitBranch, FiLayout, FiLink, FiMessageCircle, FiRefreshCw, FiServer, FiShield, FiZap } from "react-icons/fi";

import { AGENCY } from "@/lib/site";

export const about =
  "I have worked on live client stores since 2022. I like careful, technical work, where the right result is that customers never notice anything changed.";

/** `href` points to the case study behind a line, where there is one. */
export const experience = [
  {
    period: "July 2022 - Present",
    role: "WordPress and WooCommerce Developer",
    company: AGENCY,
    current: true,
    summary: "Development, maintenance and support for live WordPress and WooCommerce stores.",
    highlights: [
      { icon: FiRefreshCw, title: "Store care", text: "Tested monthly updates across nine-plus stores", href: "/work/managed-care" },
      { icon: FiServer, title: "Migrations", text: "Four sites moved to a new host, 12,965 orders intact", href: "/work/store-migration" },
      { icon: FiShield, title: "Security", text: "Malware removal and regular scans", href: "/work/malware-scanning" },
      { icon: FiLink, title: "Integrations", text: "Stock, courier, CRM and retail partners", href: "/work/store-integrations" },
      { icon: FiLayout, title: "Redesigns", text: "Stores rebuilt from Figma and prepared for launch", href: "/work/corporate-store" },
      { icon: FiCode, title: "Custom code", text: "Plugins, theme features and checkout changes", href: "/work/gift-card-program" },
      { icon: FiZap, title: "Performance", text: "Checkout speed on a Next.js and GraphQL storefront", href: "/work/headless-storefront" },
      { icon: FiGitBranch, title: "Deployments", text: "Git and Bitbucket Pipelines to Kinsta, plus SSH and WP-CLI" },
      { icon: FiCpu, title: "AI-assisted work", text: "Claude as a day-to-day coding assistant" },
      { icon: FiMessageCircle, title: "Client contact", text: "Requirements and updates, directly with clients" },
    ],
  },
  {
    period: "2025 - Present",
    role: "Freelance WordPress Developer",
    current: true,
    summary: "WordPress builds, redesigns and fixes, working directly with clients.",
    points: ["Figma designs built accurately in WordPress", "Blog and homepage redesigns", "WordPress fixes"],
    link: { href: "/work#freelance", label: "See freelance work" },
  },
  {
    period: "2021 - 2022",
    role: "Trainee Web Developer",
    summary: "Web development training with hands-on project work.",
    points: ["Built a performance evaluation system in Laravel", "HTML5, CSS and JavaScript"],
  },
];

export const education = {
  period: "2018 - 2022",
  degree: "Bachelor of Science in Information Technology",
  school: "Assumption College of Davao",
  points: ["Capstone project in web development", "Active member of the IT Student Organization"],
};

/**
 * Not shown on the site. Kept from the original resume page, where this tab was
 * hidden. Check each one against its certificate before displaying it.
 */
export const certifications = [
  {
    title: "WordPress Development Certification",
    issuer: "Online Course Platform",
    duration: "2022",
    description: "Advanced WordPress development including custom themes, plugins, and WooCommerce.",
  },
  {
    title: "Responsive Web Design Certification",
    issuer: "FreeCodeCamp",
    duration: "2021",
    description: "HTML5, CSS3, Flexbox, CSS Grid, and responsive design principles.",
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    issuer: "FreeCodeCamp",
    duration: "2021",
    description: "ES6, Regular Expressions, Debugging, Data Structures, and Algorithm Scripting.",
  },
];
