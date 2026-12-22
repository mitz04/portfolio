/** Services, each backed by case studies in lib/caseStudies.js. */
export const services = [
  {
    slug: "care-plans",
    title: "WooCommerce care plans",
    problem: "Updates feel risky, so they pile up until something breaks.",
    description:
      "I keep WordPress, WooCommerce and your plugins current. Every update is tried on a private copy before it reaches your customers.",
    deliverables: [
      "Backup before every change",
      "WordPress, WooCommerce and PHP upgrades",
      "Updates tested on staging, then repeated on live",
      "Checkout, payment and mobile checks",
      "A plain summary of what changed",
    ],
    benefit: "Your store stays current, and you hear about problems before customers do.",
    cta: "Ask about a care plan",
    proof: ["managed-care"],
  },
  {
    slug: "migrations",
    title: "Hosting migrations and DNS",
    problem: "You need to change host, but cannot afford lost orders or broken email.",
    description:
      "I rehearse the whole move first, then switch your live site over in checked steps.",
    deliverables: [
      "Test migration on the new host",
      "Order, product and customer counts matched at cutover",
      "DNS, SSL and email records",
      "Post-move checks and fixes",
    ],
    benefit: "You change host with a tested plan and a way back.",
    cta: "Plan a migration",
    proof: ["store-migration"],
  },
  {
    slug: "malware-recovery",
    title: "Malware removal and security",
    problem: "Your site was hacked, redirects visitors or has accounts you do not recognise.",
    description:
      "I find the malicious code, remove it, look for the way it got in and check that it has not come back.",
    deliverables: [
      "File, database, account and access-log checks",
      "Backdoor and rogue account removal",
      "Login and registration hardening",
      "A written report and follow-up scan",
    ],
    benefit: "You know what was found, what was fixed and what still needs attention.",
    cta: "Get help with a hacked site",
    proof: ["malware-scanning"],
  },
  {
    slug: "checkout-speed",
    title: "Checkout and store speed",
    problem: "Pages drag, filters lag or placing an order takes too long.",
    description:
      "I measure what is slow before changing anything, then remove or postpone the work your customers should not wait for.",
    deliverables: [
      "Page and checkout profiling",
      "Script and plugin clean-up",
      "Slow tasks moved to the background",
      "Checkout layout and usability fixes",
    ],
    benefit: "Customers spend less time waiting, and every change can be measured.",
    cta: "Find out what is slow",
    proof: ["headless-storefront", "subscription-store"],
  },
  {
    slug: "integrations",
    title: "Integrations and custom plugins",
    problem: "Orders are retyped by hand, or a sync fails and nobody notices.",
    description:
      "I connect WooCommerce to the systems you run on, and write small plugins when no existing one fits.",
    deliverables: [
      "Stock, courier, CRM and accounting connections",
      "Webhooks and scheduled syncs",
      "Retries and error logs",
      "Automatic packing-slip printing",
      "Custom checkout, product and order rules",
    ],
    benefit: "Less manual work, and failures you can see and fix.",
    cta: "Discuss an integration",
    proof: ["store-integrations", "order-fulfilment", "gift-card-program"],
  },
  {
    slug: "redesigns",
    title: "Store redesigns",
    problem: "Your store looks dated, or every edit means fighting a page builder.",
    description:
      "I turn Figma designs into fast, editable WordPress pages and release them without interrupting trade.",
    deliverables: [
      "Product, category, cart and checkout pages",
      "Custom blocks you can edit yourself",
      "Page-builder and plugin clean-up",
      "Mobile testing and a rehearsed launch",
    ],
    benefit: "A store that is easier to shop and easier to run.",
    cta: "Talk about a redesign",
    proof: ["corporate-store", "subscription-store"],
  },
  {
    slug: "headless",
    title: "Headless WooCommerce support",
    problem: "Your Next.js storefront needs someone who also understands WooCommerce.",
    description:
      "I work on both sides: storefront features in React, and the WordPress code that feeds them.",
    deliverables: [
      "Next.js and GraphQL features",
      "Product search and content sync",
      "Login, cart and checkout fixes",
      "Deployment pipeline fixes",
    ],
    benefit: "One person can follow a problem from the page to the database.",
    cta: "Get headless support",
    proof: ["headless-storefront"],
  },
];

export const smallJobs = [
  "Contact forms and plugin setup",
  "Form emails not arriving",
  "Payment gateway setup and faults",
  "PHP and WooCommerce upgrades",
  "Redirects and technical SEO fixes",
  "Spam account clean-up",
  "Menus and layout bugs",
  "Packing slips and order reports",
  "Bulk product updates",
  "Figma to WordPress pages",
  "Shipping, surcharge and coupon rules",
  "Structured data for search",
  "Seasonal banners and pop-ups",
  "Order import faults",
  "Blog moves and content imports",
];

export const workProcess = [
  { title: "Look first", text: "I review the site, note how it behaves now and agree the scope with you." },
  { title: "Rehearse", text: "The change is made on a private copy that cannot email customers or take payments." },
  { title: "Release", text: "I back up, then apply the tested change to live at a time that suits your trading." },
  { title: "Verify", text: "I compare the result with the starting point and send you a clear summary." },
];
