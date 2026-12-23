export const siteConfig = {
  name: "Davi Giroux",
  url: "https://devgiroux.com",
  description:
    "Davi Giroux is a software engineer from Brazil. He builds software, mostly around growth and money, and writes about it here.",
  author: {
    name: "Davi Giroux",
    twitter: "@devgiroux",
    instagram: "@devgiroux",
    youtube: "@devgiroux",
    github: "davigiroux",
  },
  links: {
    twitter: "https://twitter.com/devgiroux",
    instagram: "https://instagram.com/devgiroux",
    youtube: "https://youtube.com/@devgiroux",
    github: "https://github.com/davigiroux",
    linkedin: "https://www.linkedin.com/in/davi-giroux",
  },
  // Giscus configuration - update after setting up your GitHub repo
  giscus: {
    repo: "davigiroux/devgiroux.com" as `${string}/${string}`,
    repoId: "R_kgDOQxbZL", // Get this from https://giscus.app
    category: "Announcements",
    categoryId: "DIC_kwDOQxbZLc4C0fO3", // Get this from https://giscus.app
  },
};

export type SiteConfig = typeof siteConfig;
