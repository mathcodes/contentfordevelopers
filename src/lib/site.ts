export const SITE_URL = "https://www.contentfordevelopers.com";
export const SITE_NAME = "ContentForDevelopers";
export const SITE_DESCRIPTION =
  "Open-source collaborative learning hub for developers: data structures and algorithms with visual walkthroughs, curated resources, coding-challenge solutions and a weekly AI News briefing.";
export const REPO_URL = "https://github.com/mathcodes/contentfordevelopers";
export const CONTRIBUTING_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Dev Library", href: "/DevelopersLibrary" },
  { name: "Conventions", href: "/codingconventions" },
  { name: "Frameworks", href: "/frameworksandlibraries" },
  { name: "Accessibility", href: "/accessibilityandwcagguidelines" },
  { name: "DSA", href: "/dsa" },
  { name: "AI & Future", href: "/aiandthefuture" },
  { name: "AI News", href: "/ainews" },
] as const;

/** Every statically known route, used by the sitemap and llms.txt. */
export const staticRoutes = [
  "/",
  "/DevelopersLibrary",
  "/codingconventions",
  "/frameworksandlibraries",
  "/accessibilityandwcagguidelines",
  "/dsa",
  "/aiandthefuture",
  "/ainews",
  "/leetcode",
  "/OnlineTools",
  "/codewars",
  "/hackerrank",
  "/notes",
] as const;
