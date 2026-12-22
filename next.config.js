const fs = require("fs");
const path = require("path");

/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === "development";

const hashesPath = path.join(__dirname, "csp-hashes.json");
const scriptHashes = fs.existsSync(hashesPath)
  ? JSON.parse(fs.readFileSync(hashesPath, "utf8"))
  : [];

const csp = [
  "default-src 'none'",
  "connect-src 'self'",
  "img-src 'self'",
  `script-src 'self' ${scriptHashes.join(" ")}${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self'",
  "style-src-elem 'self'",
  "style-src-attr 'unsafe-inline'",
  "font-src 'self'",
  "media-src 'self'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
]
  .map((directive) => directive.replace(/\s+/g, " ").trim())
  .join("; ");

const nextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Referrer-Policy", value: "strict-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-XSS-Protection", value: "0" },
          {
            key: "Permissions-Policy",
            value:
              "interest-cohort=(), browsing-topics=(), camera=(), microphone=(), geolocation=(), usb=()",
          },
          { key: "Content-Security-Policy", value: csp },
          { key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Cross-Origin-Resource-Policy", value: "same-site" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          { key: "Origin-Agent-Cluster", value: "?1" },
        ],
      },
    ];
  },

  reactStrictMode: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

module.exports = nextConfig;
