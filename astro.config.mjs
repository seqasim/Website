// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://qasimlab.rutgers.edu",
  // Custom domain serves at the root — do not set base to /Website
  output: "static",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  redirects: {
    // Legacy research pages redirect to consolidated theme pages
    "/research/direct-brain-recordings/": "/research/human-intracranial-electrophysiology/",
    "/research/memory-goal-cognition/": "/research/human-single-neuron-recordings/",
    "/research/emotion-decision-making/": "/research/emotional-memory/",
    "/research/computational-methods/": "/research/computational-psychiatry/",
  },
  // Ensure trailing slashes for consistency
  trailingSlash: "always",
});
