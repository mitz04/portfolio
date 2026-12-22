/**
 * Client work delivered as a developer at Blaze Commerce.
 * Clients are anonymous on purpose: no names, domains, screenshots or details
 * that would identify or expose a store. Figures come from project records.
 * `slug` doubles as the anchor on /work, so older /work#slug links still work.
 */
export const caseStudies = [
  {
    slug: "store-migration",
    category: "Migration",
    year: "2026",
    client: "Australian retail group",
    title: "Moving a group of live stores to a new host",
    summary:
      "Four WordPress sites moved from WP Engine to Kinsta, with every order accounted for at cutover.",
    metric: { value: "12,965", label: "orders carried across, none lost" },
    overview:
      "A retail group was leaving its host on a fixed end date. Three of its sites were trading stores with order history, one was an internal product library, and a fifth was a retired blog copy that only needed archiving.",
    challenge: [
      "Stores kept taking orders while their databases were being copied.",
      "The largest sites carried about 13 GB of uploads each, and long transfers dropped partway.",
      "Each site ran its own WordPress version and integrations, so a straight copy could change how it behaved.",
    ],
    role: "I planned and ran the migrations: the clone scripts, rehearsals, cutover runbooks, DNS records and the checks after each launch. Teammates and the client signed off each go-live.",
    solution: [
      {
        title: "Rehearse on staging first",
        text: "Each site was cloned to an isolated staging copy with email and outside integrations switched off, then compared page by page with the original.",
      },
      {
        title: "Freeze, then import the difference",
        text: "At cutover the old store went into maintenance mode. A fresh database import followed, and nothing moved on until product, order and customer counts matched.",
      },
      {
        title: "Prepare DNS and SSL early",
        text: "Certificates were issued before the switch. One store also moved DNS provider, and an out-of-date email signing record was corrected on the way.",
      },
      {
        title: "Fix what only shows up after a move",
        text: "Page-builder styles that stopped loading, an unplanned WordPress upgrade by the new host, a maintenance page that travelled with the data and a missing heading font.",
      },
    ],
    flow: {
      title: "How each store was cut over",
      steps: ["Staging rehearsal", "Freeze orders", "Final import", "Match counts", "Switch DNS", "Verify live"],
    },
    results: [
      "Order counts matched the frozen source exactly on all three trading stores.",
      "All four sites went live on the new host before the old plan ended.",
      "The clone scripts and runbooks can be reused for the next move.",
    ],
    stack: ["WordPress", "WooCommerce", "Kinsta", "WP Engine", "Bunny DNS", "WP-CLI", "Bash", "Playwright"],
    service: "migrations",
  },
  {
    slug: "checkout-redesign",
    category: "Checkout",
    year: "2023",
    client: "Gift retailer",
    title: "Rebuilding a gift checkout step by step",
    summary:
      "A new checkout from Figma for phone, tablet and desktop, with recipient details, gift messages and delivery dates in one flow.",
    metric: { value: "3", label: "screen sizes designed, built and tested" },
    overview:
      "People buying gifts give a store more to handle than most shoppers do: who it is for, what the card should say and which day it should arrive. The retailer wanted all of that in a clearer checkout that worked well on a phone.",
    challenge: [
      "The shipping choice had to move from the cart into the checkout.",
      "Shoppers needed to carry on without choosing a gift card straight away.",
      "Delivery dates and shipping prices depend on the postcode, and shoppers can go back and change it.",
    ],
    role: "I did the development work on the new checkout and the fixes after launch. A designer made the Figma mockups, and teammates helped with testing and client reviews.",
    solution: [
      {
        title: "One step at a time",
        text: "Login, your details, recipient, gift message and payment were each rebuilt to the new design.",
      },
      {
        title: "Shipping inside the checkout",
        text: "Shoppers now choose delivery where they enter the address, not back in the cart.",
      },
      {
        title: "Gift cards and messages",
        text: "Card choice, message and previews open in pop-ups, so the page stays short.",
      },
      {
        title: "Fix what testing found",
        text: "Testing caught a shipping fee that vanished on the payment step and a delivery calendar that stopped responding after a postcode change.",
      },
    ],
    flow: {
      title: "The new checkout",
      steps: ["Log in", "Your details", "Recipient", "Delivery", "Gift message", "Payment"],
    },
    results: [
      "The new checkout went live in August 2023.",
      "Address search, shipping and small-screen fixes followed in the weeks after launch.",
    ],
    stack: ["WooCommerce", "PHP", "JavaScript", "CSS", "Figma", "Google address search"],
    service: "checkout-speed",
  },
  {
    slug: "store-integrations",
    category: "Integrations",
    year: "2023–2026",
    client: "Gift retailer",
    title: "Keeping a store in step with its back office",
    summary:
      "Stock, courier, CRM and retail-partner systems, all exchanging orders with one WooCommerce store.",
    metric: { value: "4", label: "back-office systems tied to one store" },
    overview:
      "This store does not work alone. Orders flow to an ERP for stock, a courier platform for shipping and a CRM for invoicing, and national retail partners send in orders of their own. When one link fails, parcels go out late or wrong.",
    challenge: [
      "Custom bundles with add-ons did not map cleanly to stock items or parcel weights.",
      "Outside systems limit request rates, page their results and sometimes return nothing useful.",
      "One bad order could stop a whole import.",
    ],
    role: "I maintain and extend these integrations: tracing failed orders, writing fixes and building new pieces such as the courier webhook plugin. Some of the original code came from earlier developers.",
    solution: [
      {
        title: "Courier updates by webhook",
        text: "A small plugin receives delivery status changes, updates the order and flags parcels that could not be delivered.",
      },
      {
        title: "Correct data to the ERP",
        text: "Add-ons on custom bundles now reach the ERP, and ship-by dates are worked out from the shipping method. Items without a SKU are never matched to the wrong product.",
      },
      {
        title: "Syncs that recover",
        text: "Weight updates retry when the courier limits requests, and busy-day order lists are read page by page so newer orders are not missed.",
      },
      {
        title: "One failure stays one failure",
        text: "A failed partner order no longer stops the rest of the import. Duplicate partner orders were fixed too.",
      },
    ],
    flow: {
      title: "What happens to an order",
      steps: ["Checkout or partner order", "WooCommerce", "ERP stock", "CRM invoice", "Courier booking", "Tracking update"],
    },
    results: [
      "Add-ons, weights and ship-by dates reach the systems that need them.",
      "Rate limits and single bad orders no longer lose updates without anyone noticing.",
      "Integration code was updated for WooCommerce's newer order storage (HPOS).",
    ],
    stack: ["PHP", "WooCommerce hooks", "REST APIs", "Webhooks", "Cin7 Core (DEAR)", "StarShipIT", "Keap", "Ordoro", "WP-Cron"],
    service: "integrations",
  },
  {
    slug: "store-pages",
    category: "Redesign",
    year: "2025",
    client: "Three online stores",
    title: "Checkout and account pages for three new storefronts",
    summary:
      "Checkout, account and content pages for three stores moving to a new storefront, plus a login form the team can restyle without code.",
    metric: { value: "3", label: "stores given new checkout and account pages" },
    overview:
      "Three stores were getting new storefronts. The parts that WordPress still handles, such as checkout, customer accounts and policy pages, had to match the new design so shoppers would not notice moving between the two.",
    challenge: [
      "Headers, footers and menus had to look the same on both sides of each store.",
      "Each store had its own design, shipping options and account features.",
      "Links could send shoppers to an older test version of the site.",
    ],
    role: "I built most of the checkout, account, footer and content pages on these three stores. Teammates built the main storefronts, and designers and testers reviewed each round.",
    solution: [
      {
        title: "Checkout, section by section",
        text: "Account, recipient, shipping, payment and order summary were each built and checked against the design.",
      },
      {
        title: "Account pages customers can use",
        text: "Login, registration and dashboard pages were restyled for desktop and mobile.",
      },
      {
        title: "A login form anyone can restyle",
        text: "I added settings for layout, fonts, colours and buttons to the WordPress Customizer, with a live preview.",
      },
      {
        title: "Content pages",
        text: "Shipping, returns, warranty, privacy and FAQ pages were made to display properly on the new storefront.",
      },
    ],
    flow: {
      title: "How each page was finished",
      steps: ["Figma design", "Build", "Phone and desktop", "Team testing", "Revisions", "Release"],
    },
    results: [
      "Checkout and account pages follow each store's new design.",
      "Problems found after launch, such as a broken checkout progress bar, were fixed.",
    ],
    stack: ["WordPress", "WooCommerce", "Blocksy", "Fluid Checkout", "PHP", "CSS", "Figma"],
    service: "redesigns",
  },
  {
    slug: "order-fulfilment",
    category: "Fulfilment",
    year: "2023–2026",
    client: "Gift retailer",
    title: "Less handwork between order and packed box",
    summary:
      "Packing slips that print themselves, video gift messages as QR codes and a surcharge that adds itself at checkout.",
    metric: { value: "3", label: "packing and order tools added to one store" },
    overview:
      "Orders in this store often carry a gift card, a personal message and a delivery deadline. The paperwork has to be right and ready in time, without someone opening each order to print it.",
    challenge: [
      "Slips had to reach the retailer's own printer from a website hosted elsewhere.",
      "Same-day orders had to stand out from orders for later dates.",
      "Free gifts and message cards are cart items too, so a per-item charge could easily count them.",
    ],
    role: "I built the printing plugin and the surcharge, and extended the gift card tool to carry video messages. The gift card tool was started by earlier developers, and I have maintained it since 2023.",
    solution: [
      {
        title: "Print from the order",
        text: "A custom plugin creates the packing slip as a PDF and sends it to the retailer's printer. Staff can reprint it from the order screen.",
      },
      {
        title: "Put video messages on paper",
        text: "A shopper's video message becomes a QR code on the printed gift card, ready to scan.",
      },
      {
        title: "Charge the surcharge correctly",
        text: "A fuel surcharge is added at checkout for each item. Free gifts are not counted, and coupons cannot discount it.",
      },
      {
        title: "Keep same-day orders in view",
        text: "The same-day gift card filter was corrected as delivery methods changed.",
      },
    ],
    flow: {
      title: "From order to box",
      steps: ["Order placed", "Slip created", "Sent to printer", "Gift card and QR", "Packed", "Courier booking"],
    },
    results: [
      "Packing slips can print without anyone opening the order.",
      "Gift cards carry a scannable video message when the shopper adds one.",
      "The surcharge applies itself, with a second check as the order is saved.",
    ],
    stack: ["PHP", "WooCommerce hooks", "Printus", "PDF generation", "PHPWord", "MySQL", "JavaScript"],
    service: "integrations",
  },
  {
    slug: "malware-scanning",
    category: "Security",
    year: "2026",
    client: "Multi-site retailer",
    title: "Malware clean-up and regular security scans",
    summary:
      "Removed active backdoors from a live store, then rebuilt the scan process so the same signs are not missed again.",
    metric: { value: "650k+", label: "files checked in a typical scan" },
    overview:
      "A group of WooCommerce sites with a history of break-ins needed two things: infections removed without taking the stores down, and a routine that would show whether they stayed clean.",
    challenge: [
      "Malicious code was hidden inside ordinary-looking plugin files.",
      "A backdoor turned up during a routine update after earlier scans had passed the site.",
      "Clean-up had to happen on stores that were still trading.",
    ],
    role: "I wrote and run the scan and clean-up runbooks, investigate what they find, carry out approved fixes and prepare the client reports.",
    solution: [
      {
        title: "Separate looking from changing",
        text: "Scans are read-only. Anything that alters a site follows its own runbook, with a backup and approval first.",
      },
      {
        title: "Check more than files",
        text: "Each run covers file checksums, themes, the database, admin accounts, access logs and signs of defacement.",
      },
      {
        title: "Learn from the miss",
        text: "Checksum mismatches used to be sampled. Now each one is reviewed, with extra pattern checks added after the backdoor was found.",
      },
      {
        title: "Close the way in",
        text: "Clean-ups removed rogue accounts, reset security keys, tightened registration settings and required two-factor login for administrators.",
      },
    ],
    flow: {
      title: "Scan and response",
      steps: ["Read-only scan", "Investigate", "Back up", "Approved clean-up", "Re-scan", "Client report"],
    },
    results: [
      "Two unrelated malware families were found and removed from live code.",
      "Follow-up scans confirmed the removed files had not returned.",
      "The client gets a report for each site and one summary after every full run.",
    ],
    stack: ["WP-CLI", "Bash", "SSH", "MySQL", "Kinsta", "Two-factor login", "PDF reports"],
    service: "malware-recovery",
  },
  {
    slug: "card-payments",
    category: "Checkout",
    year: "2024",
    client: "Gift retailer",
    title: "New card payments, and the cause of a slow checkout",
    summary:
      "Took a new PayPal card form from failing tests to live, then found the plugin behind nine-second orders.",
    metric: { value: "9.2s → 3.1s", label: "average order time on the test site with one plugin off" },
    overview:
      "The retailer wanted shoppers to pay by card through PayPal, but the new option would not show at checkout. Later the same year, placing an order was taking about nine seconds.",
    challenge: [
      "The card form stayed hidden, and nothing on the page explained why.",
      "Test payments failed even after the form appeared.",
      "Dozens of plugins ran during checkout, and any of them could be the slow one.",
    ],
    role: "I set up, tested and released the PayPal change, working with the client and PayPal's support team. I also ran the checkout speed tests on the staging site.",
    solution: [
      {
        title: "Find why it was hidden",
        text: "New payment methods also had to be allowed for each customer type, a setting that lives in a separate plugin.",
      },
      {
        title: "Fix the failing payment",
        text: "The logs pointed to the cancel address sent to PayPal. With that corrected, test payments went through.",
      },
      {
        title: "Match the checkout",
        text: "Fonts, the pay-later option and a please-wait message were adjusted to suit the store.",
      },
      {
        title: "Test plugins in groups",
        text: "Plugins were switched off in batches and test orders timed, until one delivery-date plugin stood out.",
      },
    ],
    flow: {
      title: "Finding the slow plugin",
      steps: ["Time test orders", "Switch off a batch", "Time again", "Narrow it down", "Contact the maker", "Test their update"],
    },
    results: [
      "PayPal card payments went live in June 2024.",
      "One plugin accounted for about six of the nine seconds.",
      "The maker's update was tested and did not help, so the store had facts to decide with, not guesses.",
    ],
    stack: ["WooCommerce", "PayPal", "PHP", "CSS", "Staging tests"],
    service: "checkout-speed",
  },
  {
    slug: "headless-storefront",
    category: "Performance",
    year: "2026",
    client: "Gift retailer",
    title: "Speeding up a headless store and its checkout",
    summary:
      "Moved slow order tasks out of the customer's way, cut repeated search syncs and shipped features on the Next.js storefront.",
    metric: { value: "3 → 1", label: "search syncs per product save" },
    overview:
      "The storefront runs on Next.js, with WooCommerce behind it for products, cart and checkout. Placing an order triggered printing, CRM and stock work before the customer saw a confirmation, and saving one product could take over 20 seconds.",
    challenge: [
      "Dozens of plugins ran code on every order, so the slow parts were hard to pin down.",
      "Each product save updated the search index three times and waited on the storefront.",
      "Checkout changes had to be easy to undo on a store that trades every day.",
    ],
    role: "I profiled the checkout, wrote the back-end optimisations and shipped storefront features and fixes in the Next.js code. The storefront itself was built by a wider team.",
    solution: [
      {
        title: "Measure each callback",
        text: "A custom profiler recorded time per plugin callback, database query and outside request while an order was placed.",
      },
      {
        title: "Move work to the background",
        text: "Packing-slip PDFs, CRM updates and partner stock pushes run in a queue after the order is placed.",
      },
      {
        title: "Switch each change separately",
        text: "Each optimisation has its own setting. One made checkout slower in testing, and it was taken out.",
      },
      {
        title: "Sync once per save",
        text: "Product changes are queued, merged and sent to search once, and the storefront refreshes without holding up the editor.",
      },
    ],
    flow: {
      title: "After a customer places an order",
      steps: ["Payment", "Order saved", "Confirmation shown", "Queue: PDFs", "Queue: CRM", "Queue: stock"],
    },
    results: [
      "Printing, CRM and stock pushes no longer sit between the customer and the confirmation page.",
      "Product editors no longer wait for search and storefront updates.",
      "The storefront gained variable products, sale and shipping badges and clearer login errors.",
    ],
    stack: ["Next.js", "React", "GraphQL", "Typesense", "Action Scheduler", "PHP", "Vercel", "Bitbucket Pipelines"],
    service: "checkout-speed",
  },
  {
    slug: "subscription-store",
    category: "Redesign",
    year: "2026",
    client: "Subscription pet-food store",
    title: "Redesigning a subscription store while it traded",
    summary:
      "New product, category and checkout pages from Figma, a lighter category page and a safe purge of 66,193 fake accounts.",
    metric: { value: "65%", label: "less JavaScript on a key category page" },
    overview:
      "The store sells one-off and subscription orders with postcode-based delivery. It needed modern shopping pages on mobile without disturbing active subscriptions.",
    challenge: [
      "Subscriptions, postcode checks and caching all meet on the product page.",
      "Every filter tap triggered a request that took one to two seconds.",
      "Bots had created tens of thousands of customer accounts.",
    ],
    role: "I built the theme changes, ran the staging and live releases and carried out the performance and spam clean-up work. Design, advertising and client management were handled by others.",
    solution: [
      {
        title: "Build to the Figma design",
        text: "Product, category, filter and checkout pages were rebuilt, checked at each screen size and tracked in a written register of issues and decisions.",
      },
      {
        title: "Follow the subscription data",
        text: "After launch I traced a fault where the subscribe option was lost at add to cart, fixed it, then tested the choice through postcode checks and page reloads.",
      },
      {
        title: "Remove weight",
        text: "Unused and duplicate scripts were dropped, GIFs became video loops and embedded players load only when clicked.",
      },
      {
        title: "Rehearse the account purge",
        text: "The full purge ran on staging first. Unclear accounts were kept, and customers with orders were protected.",
      },
    ],
    flow: {
      title: "How the fake accounts were removed",
      steps: ["Set safe rules", "Rehearse on staging", "Compare counts", "Back up live", "Purge in batches", "Verify orders"],
    },
    results: [
      "JavaScript on the measured category page fell from 1.9 MB to 660 KB.",
      "Filter choices respond at once and load results in a single request.",
      "66,193 fake accounts were removed while 22 real orders came through.",
      "A database error that appeared about 100 times a day was fixed.",
    ],
    stack: ["WooCommerce Subscriptions", "PHP", "JavaScript", "Figma", "Fluid Checkout", "Cloudflare Turnstile"],
    service: "redesigns",
  },
  {
    slug: "corporate-store",
    category: "Redesign",
    year: "2026",
    client: "B2B gifting store",
    title: "Rebuilding a corporate store off a page builder",
    summary:
      "A B2B store moved from Astra and Elementor to a lighter block theme the client can edit.",
    metric: { value: "13", label: "older plugins retired" },
    overview:
      "The corporate store had grown around a page builder and a stack of overlapping plugins. The aim was a cleaner storefront and checkout, without disrupting orders already in progress.",
    challenge: [
      "Business orders carry delivery dates, branding choices and multiple recipients.",
      "The client wanted to edit the homepage without a page builder.",
      "Theme, plugins and content all had to change over in one release.",
    ],
    role: "I built the theme, blocks and checkout changes, worked through QA feedback and prepared the go-live scripts. A designer supplied the prototype, and teammates helped with QA.",
    solution: [
      {
        title: "Editable blocks",
        text: "Homepage sections became custom blocks with simple fields and a styled preview in the WordPress editor.",
      },
      {
        title: "Checkout for business orders",
        text: "Delivery options, presentation choices and packing slips were rebuilt around how corporate orders are packed, and checked on the server.",
      },
      {
        title: "Rework the shopping path",
        text: "Search, header, category, product, cart panel, wishlist and build-your-own bundle pages were all redesigned.",
      },
      {
        title: "Practise the launch",
        text: "The switch was scripted and simulated first, with sample orders compared before and after.",
      },
    ],
    flow: {
      title: "Release process",
      steps: ["Prototype", "Theme build", "QA rounds", "Go-live simulation", "Scripted switch", "Order checks"],
    },
    results: [
      "13 plugins were retired, including the page builder and its add-ons.",
      "The homepage can be edited in the standard WordPress editor.",
      "The launch script and order comparisons were kept for later releases.",
    ],
    stack: ["Blocksy", "ACF Blocks", "Fluid Checkout", "PHP", "WP-CLI", "Bitbucket Pipelines"],
    service: "redesigns",
  },
  {
    slug: "gift-card-program",
    category: "Custom build",
    year: "2026",
    client: "Three-brand US retailer",
    title: "A gift card program with its own rules",
    summary:
      "Digital gift cards for three brands, with custom artwork, checkout rules and bookkeeping kept separate.",
    metric: { value: "3", label: "brands sharing one gift card system" },
    overview:
      "The retailer wanted gift cards for each of its brands, but an off-the-shelf plugin treated them as ordinary coupons. That caused problems with promotions, wording and accounting.",
    challenge: [
      "Gift cards must not be bought with a discount, yet should work beside normal offers when spent.",
      "Each brand needed its own card design and its own accounting line.",
      "The plugin's gift form did not work with the store's checkout.",
    ],
    role: "I built the custom rules, card artwork and accounting mapping, tested them and ran the staged launch. The client and their accountant confirmed the business rules.",
    solution: [
      {
        title: "Extend instead of replace",
        text: "A proven WooCommerce plugin handles balances. A small custom layer adds the retailer's rules and wording.",
      },
      {
        title: "Generate the artwork",
        text: "Emailed and printable cards are drawn from each brand's design, with the shopper's chosen style and amount.",
      },
      {
        title: "Fit the checkout",
        text: "Recipient details and scheduled delivery were reconnected to the custom checkout.",
      },
      {
        title: "Keep the books straight",
        text: "Redemptions are mapped to a separate QuickBooks item for each brand.",
      },
    ],
    flow: {
      title: "Path to launch",
      steps: ["Agree the rules", "Sandbox build", "Staging tests", "Hidden live launch", "Public launch", "Check real sales"],
    },
    results: [
      "The program went live in December 2026, and the first real card sales were checked.",
      "Automated browser tests covered the client's requirements on staging.",
      "Staff have a one-page guide for issuing cards.",
    ],
    stack: ["PHP", "WooCommerce", "Smart Coupons", "Fluid Checkout", "QuickBooks sync", "Playwright"],
    service: "integrations",
  },
  {
    slug: "managed-care",
    category: "Care",
    year: "2022–2026",
    client: "Nine-plus WooCommerce stores",
    title: "Monthly care for stores that cannot go down",
    summary:
      "Updates tested on an isolated copy, repeated on live and checked through a real checkout.",
    metric: { value: "9+", label: "live stores looked after" },
    overview:
      "These stores sell everything from bikes to pet supplies. Each needs WordPress, WooCommerce and dozens of plugins kept current without breaking payments, shipping or stock.",
    challenge: [
      "A small plugin update can break a payment method or checkout field.",
      "A staging copy can email real customers or alter real stock if it is not isolated.",
      "Every store has its own theme, gateways and exceptions.",
    ],
    role: "I run site updates from backup to client report, write the staging safeguards and automated tests, and fix what the checks uncover.",
    solution: [
      {
        title: "Isolate staging",
        text: "A small plugin blocks email, analytics and outside connections on test copies before any update begins.",
      },
      {
        title: "Test in order of risk",
        text: "Checkout, payments and shipping come first, then account pages, search, forms and design.",
      },
      {
        title: "Replay on live",
        text: "The same tested versions are applied to live after a fresh backup, then compared with the earlier baseline.",
      },
      {
        title: "Write it down",
        text: "Each store has its own runbook, change log and list of updates to hold back.",
      },
    ],
    flow: {
      title: "A monthly update",
      steps: ["Back up", "Copy to staging", "Isolate", "Update and test", "Repeat on live", "Report"],
    },
    results: [
      "Update rounds have caught faults such as a card-payment outage and broken PayPal buttons.",
      "Ghost Inspector checks run on desktop and mobile, including checkout.",
      "Clients receive a plain summary of what changed.",
    ],
    stack: ["WooCommerce", "Ghost Inspector", "Playwright", "WP-CLI", "Kinsta", "mu-plugins", "Git"],
    service: "care-plans",
  },
];

export const caseBySlug = Object.fromEntries(caseStudies.map((c) => [c.slug, c]));

export const workStats = [
  // Main tasks assigned and closed at Blaze Commerce since July 2022, subtasks excluded.
  { value: 1700, suffix: "+", label: "client and team tasks completed" },
  { value: 12965, label: "orders migrated, none lost" },
  { value: 66193, label: "fake accounts removed" },
  // Client folders with at least one main task closed by me: 34 in December 2026.
  { value: 30, suffix: "+", label: "client accounts worked on" },
];
