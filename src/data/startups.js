// All text, numbers and links for the startup landing page (src/pages/Startups.jsx).
// Edit this file to change what the page says.

export { AUDIT_URL } from "./landing";

export const STARTER_PRICE = 480; // USD per month

export const hero = {
  eyebrow: "Growth marketing for startups",
  titleStart: "We Help Startups Build a",
  titleHighlight: "Profitable Business",
  titleEnd: "Within 12 Months",
  text: `Get a complete growth marketing team covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`,
  promises: ["$0 onboarding fee", "Month-to-month, no yearly contract", "Work starts in week 1", `Plans from $${STARTER_PRICE}/month`],
};

// "Results we've delivered": every number here comes from real client work.
// logo: file in /public (optional, falls back to the monogram).
export const results = [
  {
    name: "Opus Clip",
    category: "SaaS · Video Repurposing",
    monogram: "OC",
    logo: "/clients/logos/opusclip.png",
    metric: "14,000+",
    metricLabel: "active paid subscribers",
    outcome: "Turned free users into a base of paying customers.",
  },
  {
    name: "HeyGen",
    category: "SaaS · AI Avatars",
    monogram: "HG",
    logo: "/clients/logos/heygen.png",
    metric: "32,000+",
    metricLabel: "active Pro accounts",
    outcome: "Converted trial users into long-term subscribers.",
  },
  {
    name: "Clay",
    category: "SaaS · Lead Research",
    monogram: "C",
    logo: "/clients/logos/clay.png",
    metric: "800+",
    metricLabel: "enterprise clients",
    outcome: "Outreach campaigns with 70%+ email open rates.",
  },
  {
    name: "Harvey AI",
    category: "SaaS · Legal AI",
    monogram: "H",
    logo: "/clients/logos/harvey.png",
    metric: "Top Law Firms",
    metricLabel: "won as clients",
    outcome: "White-glove 30-day legal pilots that proved value fast.",
  },
  {
    name: "TextYess",
    category: "SaaS · E-commerce",
    monogram: "TY",
    logo: "/clients/logos/textyess.png",
    metric: "1,800+",
    metricLabel: "Shopify merchants",
    outcome: "Grew an active merchant base on the platform.",
  },
  {
    name: "Custom Mechanics Ltd",
    category: "Auto Service · Bermuda",
    monogram: "CM",
    metric: "$600K",
    metricLabel: "revenue in one year",
    outcome: "150 service bookings every month from always-on booking funnels.",
  },
  {
    name: "EMANS Educational System",
    category: "Education · Sialkot",
    monogram: "ES",
    metric: "+$900K",
    metricLabel: "added revenue",
    outcome: "Higher student admissions every intake from enrolment campaigns.",
  },
  {
    name: "Nestlé",
    category: "FMCG · Product Launches",
    monogram: "N",
    logo: "/clients/logos/nestle.jpg",
    metric: "1.5M",
    metricLabel: "in sales",
    outcome: "Local geographic campaigns that launched new products.",
  },
  {
    name: "Pierre Yovanovitch",
    category: "Interior Design · Paris",
    monogram: "PY",
    logo: "/clients/logos/pierre-yovanovitch.png",
    metric: "2 Projects",
    metricLabel: "won",
    outcome: "The Die Walküre opera set design and the Beauregard gallery in New York.",
  },
  {
    name: "Studio Ashby",
    category: "Interior Design · London",
    monogram: "SA",
    logo: "/clients/logos/studio-ashby.png",
    metric: "2 Projects",
    metricLabel: "won",
    outcome: "Kensington House and One Crown Place.",
  },
  {
    name: "Achille Salvagni",
    category: "Interior Design · Rome",
    monogram: "AS",
    logo: "/clients/logos/achille-salvagni.png",
    metric: "Palm Beach",
    metricLabel: "atelier project won",
    outcome: "Secured the Worth Avenue atelier through targeted SEO research.",
  },
];

// "Most agencies aren't built for startups": what others do vs what MSK does.
export const promise = {
  eyebrow: "Built for startups",
  title: "Most agencies aren't built for startups. We are.",
  text: "You don't have the budget to waste or the time to wait. So we removed everything that makes agencies slow and expensive for early-stage teams.",
  items: [
    {
      icon: "fee",
      title: "No onboarding fee",
      them: "Many agencies charge a setup fee before any work starts.",
      us: "You pay $0 to onboard. Your budget goes into growth from day one.",
    },
    {
      icon: "speed",
      title: "No months of research",
      them: "Many agencies spend months on audits and slide decks.",
      us: "We plan in week 1 and start launching right after.",
    },
    {
      icon: "contract",
      title: "No yearly contracts",
      them: "Many agencies lock you into 6–12 month retainers.",
      us: "Month-to-month. We keep you by getting results, not by contract.",
    },
    {
      icon: "price",
      title: `From $${STARTER_PRICE}/month`,
      them: "Full-service agencies often cost several thousand a month.",
      us: `A complete growth team from $${STARTER_PRICE}/month, sized to your stage.`,
    },
  ],
};

// Services for startups. `to` links to the existing service page on the site.
export const services = [
  { icon: "strategy", title: "Growth Strategy", text: "A clear 12-month plan: who to target, which channels to use and what to measure.", to: "/booknow" },
  { icon: "content", title: "Content Marketing", text: "Posts, blogs, landing pages and emails that explain your product and build trust.", to: "/contentwriting" },
  { icon: "seo", title: "SEO, GEO & AEO", text: "Rank on Google and get recommended by AI search like ChatGPT and Perplexity.", to: "/seo" },
  { icon: "ads", title: "Paid Advertising", text: "Meta and Google campaigns tuned for sign-ups, demos and sales, not just clicks.", to: "/paid-ads-marketing" },
  { icon: "leads", title: "Lead Generation", text: "Targeted B2B outreach and funnels that fill your pipeline with qualified leads.", to: "/businesslead" },
  { icon: "web", title: "Website & Landing Pages", text: "Fast, conversion-focused sites that turn visitors into users and customers.", to: "/websitedevelopment" },
  { icon: "social", title: "Social Media & Design", text: "Scroll-stopping designs and a consistent brand across every channel.", to: "/socialmediadesign" },
  { icon: "video", title: "Video & Reels", text: "Short-form videos and product demos that stop the scroll and explain fast.", to: "/videoedit" },
  { icon: "automation", title: "Automation & AI Agents", text: "Automated follow-ups, onboarding and reporting so a small team can do more.", to: "/business-automation-ai-agents" },
];

// The 12-month path to profitability.
export const roadmap = [
  {
    period: "Month 1",
    title: "Plan & Launch",
    text: "A growth audit and 12-month plan in week 1, tracking set up, and your first campaigns live, no months of research.",
  },
  {
    period: "Months 2–3",
    title: "Find What Works",
    text: "Test channels, messages and offers fast. Build the website, content and funnels around the winners.",
  },
  {
    period: "Months 4–6",
    title: "Build Traction",
    text: "Double down on the best channels, grow SEO and lead generation, and turn traffic into a steady flow of customers.",
  },
  {
    period: "Months 7–9",
    title: "Scale",
    text: "Scale the campaigns with the best return, automate follow-ups, and bring your cost per customer down.",
  },
  {
    period: "Months 10–12",
    title: "Profitability",
    text: "Optimise for profit, not just growth: better retention, higher customer value and a marketing engine that pays for itself.",
  },
];

// Testimonials. The section is hidden until at least one is added here.
// Paste your real LinkedIn recommendations, e.g.:
// { quote: "…", name: "Jane Smith", role: "Founder, Acme", photo: "/testimonials/jane.jpg" (optional) },
export const testimonials = [];

export const faqs = [
  {
    q: `What do I get for $${STARTER_PRICE}/month?`,
    a: `The startup plan starts with the channel that will move your business fastest, for example paid ads, SEO or lead generation, plus the strategy and reporting around it. As you grow, you can add more services. We agree the exact scope on your free call, before you pay anything.`,
  },
  {
    q: "Is there really no onboarding fee?",
    a: "Yes. There is no setup or onboarding fee. You only pay the monthly plan.",
  },
  {
    q: "Do I have to sign a long contract?",
    a: "No. We work month to month with no yearly contract. If we're not delivering, you can stop.",
  },
  {
    q: "How fast will we see results?",
    a: "Work starts in week 1, so you'll see campaigns, content and early data within the first month. Paid ads usually show results fastest; SEO builds over a few months and keeps compounding.",
  },
  {
    q: "What stage of startup do you work with?",
    a: "From pre-launch to post-revenue. We help early teams launch and win their first customers, and growing startups scale what already works.",
  },
  {
    q: "Do you work with startups outside the USA?",
    a: "Yes. We work fully remote with startups in the USA, UK, Bermuda and beyond, and adjust meeting times to your time zone.",
  },
];
