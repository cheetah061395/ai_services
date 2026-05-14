export const siteConfig = {
  name: "Riveo AI",
  legalName: "Riveo AI",
  domain: "riveoai.com",
  url: "https://riveoai.com",
  email: "hello@riveoai.com",
  description:
    "Riveo AI helps technical companies improve answer engine visibility so AI systems can find, parse, trust, and cite their products.",
  shortDescription: "AEO strategy and implementation for technical companies.",
  sameAs: ["https://github.com/cheetah061395"],
  services: [
    "Answer Engine Optimization",
    "Generative Engine Optimization",
    "AI visibility audits",
    "llms.txt implementation",
    "Structured data implementation",
    "Crawlability and indexability improvements"
  ]
};

export function absoluteUrl(path: string) {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
