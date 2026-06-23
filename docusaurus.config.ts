import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

console.log(__dirname);

const config: Config = {
  title: "HOOPS Visualize Web",
  tagline: "The Leading Graphics SDK",
  favicon: "img/hcfavicon.svg",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://benjamin-zamour.github.io",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/viz-web-landing-page/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "benjamin-zamour", // Usually your GitHub org/user name.
  projectName: "viz-web-landing-page", // Usually your repo name.
  trailingSlash: false, // GitHub pages does not like trailing slashes

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  customFields: {
    demoUrl: "http://localhost:4200",
    serverHost: "localhost",
    serverPort: "11180",
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss:
            "/home/benjamin/Bureau/dev/hoops-visualize-web/applications/hoops/apps/visualize-web/src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: "img/docusaurus-social-card.jpg",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "HOOPS Visualize Web",
      logo: {
        alt: "HOOPS Visualize Web",
        src: "img/logo.png",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Samples",
        },
        {
          to: "/demo",
          label: "Demo",
          position: "left",
        },
        {
          href: "https://www.techsoft3d.com/developers/products/hoops-visualize/",
          label: "Web site",
          position: "right",
        },
        {
          href: "https://github.com/techsoft3d",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "HOOPS Visualize Web",
          items: [
            {
              label: "Web site",
              to: "https://www.techsoft3d.com/developers/products/hoops-visualize/",
            },
            {
              label: "Samples",
              to: "/samples",
            },
            {
              label: "Documentation",
              to: "https://docs.techsoft3d.com/hoops/visualize-web/",
            },
            {
              label: "FAQ",
              to: "https://www.techsoft3d.com/developers/products/hoops-visualize/#faq",
            },
            {
              label: "Blogs",
              to: "https://www.techsoft3d.com/developers/products/hoops-visualize/#blogs",
            },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Forum",
              href: "https://forum.techsoft3d.com/",
            },
            {
              label: "GitHub",
              href: "https://github.com/techsoft3d",
            },
            {
              label: "Youtube",
              href: "https://www.youtube.com/user/TechSoft3D",
            },
            {
              label: "X",
              href: "https://x.com/TechSoft3D",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "Terms and conditions",
              to: "https://www.techsoft3d.com/legal/tpa/",
            },
            {
              label: "Privacy Policy",
              href: "https://www.techsoft3d.com/legal/privacy-policy/",
            },
            {
              label: "Security",
              href: "https://www.techsoft3d.com/legal/security/",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Techsoft3D HOOPS Visualize Web.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
