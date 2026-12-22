// Single source of truth for primary navigation links.
// Previously Nav and MobileNav each hardcoded their own (inconsistent) lists.
export const navLinks = [
  { name: "home", path: "/" },
  { name: "services", path: "/services" },
  { name: "resume", path: "/resume" },
  { name: "work", path: "/work" },
];

/** True on the page itself and on pages below it, such as /work/some-project. */
export const isActivePath = (path, pathname) =>
  path === pathname || (path !== "/" && pathname.startsWith(`${path}/`));
