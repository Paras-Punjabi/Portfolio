const PRIORITY_MAP = {
  "/": 1.0,
  "/work": 0.9,
  "/timeline": 0.85,
  "/skills": 0.85,
  "/chatbot": 0.75,
  "/contact": 0.7,
};

const CHANGEFREQ_MAP = {
  "/": "weekly",
  "/work": "weekly",
  "/timeline": "monthly",
  "/skills": "monthly",
  "/chatbot": "monthly",
  "/contact": "monthly",
};

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://paras-punjabi.vercel.app",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: ["/api/*"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: ["/", "/llms.txt"],
        disallow: ["/api/"],
      },
      {
        userAgent: "GPTBot",
        allow: ["/", "/llms.txt"],
        disallow: ["/api/"],
      },
      {
        userAgent: "OAI-SearchBot",
        allow: ["/", "/llms.txt"],
        disallow: ["/api/"],
      },
      {
        userAgent: "ChatGPT-User",
        allow: ["/", "/llms.txt"],
        disallow: ["/api/"],
      },
      {
        userAgent: "PerplexityBot",
        allow: ["/", "/llms.txt"],
        disallow: ["/api/"],
      },
      {
        userAgent: "ClaudeBot",
        allow: ["/", "/llms.txt"],
        disallow: ["/api/"],
      },
      {
        userAgent: "Google-Extended",
        allow: ["/", "/llms.txt"],
        disallow: ["/api/"],
      },
    ],
  },
  transform: async (config, path) => ({
    loc: path,
    changefreq: CHANGEFREQ_MAP[path] || config.changefreq,
    priority: PRIORITY_MAP[path] ?? config.priority,
    lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
  }),
};
