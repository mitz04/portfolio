import { FaCss3, FaHtml5, FaJs, FaNodeJs } from "react-icons/fa";
import { FiServer, FiShoppingCart, FiTerminal } from "react-icons/fi";
import {
  SiAnthropic,
  SiBitbucket,
  SiBootstrap,
  SiCanva,
  SiFigma,
  SiGit,
  SiGithub,
  SiJquery,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPlaywright,
  SiPostman,
  SiTailwindcss,
  SiWordpress,
} from "react-icons/si";

/** Levels in order, strongest first. */
export const levels = ["Expert", "Advanced", "Intermediate", "Basic"];

/** Tools and levels, shared by the homepage and the resume. Strongest first. `level` is optional. */
export const skills = [
  { name: "WordPress", icon: SiWordpress, group: "CMS & e-commerce", level: "Expert" },
  { name: "WooCommerce", icon: FiShoppingCart, group: "CMS & e-commerce", level: "Expert" },
  { name: "PHP", icon: SiPhp, group: "Back end", level: "Advanced" },
  { name: "MySQL", icon: SiMysql, group: "Back end", level: "Advanced" },
  { name: "HTML5", icon: FaHtml5, group: "Front end", level: "Advanced" },
  { name: "CSS3", icon: FaCss3, group: "Front end", level: "Advanced" },
  { name: "jQuery", icon: SiJquery, group: "Front end", level: "Advanced" },
  { name: "Tailwind CSS", icon: SiTailwindcss, group: "Front end", level: "Advanced" },
  { name: "Bootstrap", icon: SiBootstrap, group: "Front end", level: "Advanced" },
  { name: "Git", icon: SiGit, group: "Tools", level: "Advanced" },
  { name: "GitHub", icon: SiGithub, group: "Tools", level: "Advanced" },
  { name: "Bitbucket", icon: SiBitbucket, group: "Tools", level: "Advanced" },
  { name: "JavaScript", icon: FaJs, group: "Front end", level: "Intermediate" },
  { name: "Postman", icon: SiPostman, group: "Tools", level: "Intermediate" },
  { name: "Figma", icon: SiFigma, group: "Tools", level: "Intermediate" },
  { name: "Canva", icon: SiCanva, group: "Tools", level: "Intermediate" },
  { name: "Next.js", icon: SiNextdotjs, group: "Front end", level: "Basic" },
  { name: "Node.js", icon: FaNodeJs, group: "Back end", level: "Basic" },
  { name: "Claude", icon: SiAnthropic, group: "Deployment & AI" },
  { name: "Bitbucket Pipelines", icon: SiBitbucket, group: "Deployment & AI" },
  { name: "Kinsta", icon: FiServer, group: "Deployment & AI" },
  { name: "SSH", icon: FiTerminal, group: "Deployment & AI" },
  { name: "WP-CLI", icon: SiWordpress, group: "Deployment & AI" },
  { name: "Playwright", icon: SiPlaywright, group: "Deployment & AI" },
];
