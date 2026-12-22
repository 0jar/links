import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import netlify from "@astrojs/netlify";

export default defineConfig({
  output: "static",
  adapter: process.env.NETLIFY ? netlify() : vercel(),
  build: {
    inlineStylesheets: "never",
  },
});
