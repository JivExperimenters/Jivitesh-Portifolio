import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Jivitesh | Product Design & AI Portfolio",
  description:
    "Product Design & AI/Software Engineering portfolio, Career Research, Portfolio Plan, Build A/B, and Readable Résumé.",
  base: "/Jivitesh-Portifolio/",
  themeConfig: {
    nav: [
      { text: "Home", link: "/" },
      { text: "Build A/B", link: "/build" },
      { text: "Portfolio Plan", link: "/plan" },
      { text: "Career Research", link: "/research/career" },
      { text: "Selected Work", link: "/work" },
      { text: "Résumé", link: "/resume" },
    ],
    sidebar: [
      {
        text: "Portfolio, Plan & Build A/B",
        items: [
          { text: "Home", link: "/" },
          { text: "Build A/B Record", link: "/build" },
          { text: "Portfolio Plan", link: "/plan" },
          { text: "Career Research", link: "/research/career" },
          { text: "Selected Work", link: "/work" },
          { text: "Readable Résumé", link: "/resume" },
        ],
      },
    ],
    socialLinks: [
      { icon: "github", link: "https://github.com/JivExperimenters/Jivitesh-Portifolio" },
    ],
  },
});
