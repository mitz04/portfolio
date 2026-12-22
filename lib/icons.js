import {
  FiAlertCircle,
  FiCode,
  FiCreditCard,
  FiCornerUpRight,
  FiLayout,
  FiFileText,
  FiGift,
  FiPenTool,
  FiPrinter,
  FiSearch,
  FiTruck,
  FiUserX,
  FiLink,
  FiMail,
  FiMessageSquare,
  FiRefreshCw,
  FiServer,
  FiShield,
  FiShoppingBag,
  FiZap,
} from "react-icons/fi";

/** One icon per service and per case study, shared by /work and /services. */
export const serviceIcons = {
  "care-plans": FiRefreshCw,
  migrations: FiServer,
  "malware-recovery": FiShield,
  "checkout-speed": FiZap,
  integrations: FiLink,
  redesigns: FiLayout,
  headless: FiCode,
};

/** Which animated scene goes with each service. */
export const serviceScenes = {
  "care-plans": "managed-care",
  migrations: "store-migration",
  "malware-recovery": "malware-scanning",
  "checkout-speed": "subscription-store",
  integrations: "store-integrations",
  redesigns: "corporate-store",
  headless: "headless-stack",
};

/** Same order as smallJobs in lib/services.js. */
export const smallJobIcons = [
  FiMessageSquare,
  FiMail,
  FiCreditCard,
  FiRefreshCw,
  FiCornerUpRight,
  FiUserX,
  FiLayout,
  FiPrinter,
  FiShoppingBag,
  FiPenTool,
  FiTruck,
  FiSearch,
  FiGift,
  FiAlertCircle,
  FiFileText,
];
