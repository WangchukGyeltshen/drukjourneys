import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "./src/lib/contact";

// Every enquiry goes to these two contacts, so a build that still carries the
// placeholders would send real visitors nowhere. Warn, but do not stop the build.
function warnOnPlaceholderContacts() {
  const problems = [];
  if (/^9750+$/.test(WHATSAPP_NUMBER)) problems.push(`WhatsApp number ${WHATSAPP_NUMBER}`);
  if (CONTACT_EMAIL.endsWith(".example")) problems.push(`email ${CONTACT_EMAIL}`);
  if (problems.length > 0) {
    console.warn(`\n⚠ Placeholder contact details in src/lib/contact.ts: ${problems.join(" and ")}. Replace them before launch.\n`);
  }
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Stops `next dev` from writing upgrade instructions into AGENTS.md on every run.
    agentUpgrade: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) warnOnPlaceholderContacts();
  return nextConfig;
}
