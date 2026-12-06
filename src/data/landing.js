// All text, images and links used by the landing page (src/pages/Landing.jsx).
// Edit this file to update the landing page content.

const img = (transform, file) =>
  `https://res.cloudinary.com/doxjoisef/image/upload/${transform}/${file}`;

export const BLOGS_URL = "https://mskeditors.com/blogs";
export const AUDIT_URL =
  "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2k_wxWfT7nj189eZ6vCPupRai_cpeAhgyle_8WaMKJ7guLxoizv8kJ1MWmqWvVodmPUTpOl4Vb";

export const hero = {
  eyebrow: "Marketing & Business Development Agency",
  titleStart: "We scale revenue for",
  titleHighlight: "Service & SaaS business",
  text: "We drive paid subscribers for SaaS companies and booked appointments for local service businesses through digital marketing ecosystems built for always-on revenue.",
};

// "Clients we've worked with" scrolling cards.
// image: card photo (optional, falls back to a large logo).
// logo: file in /public/clients/logos (optional, falls back to the monogram).
// metric + result: the headline result shown on the card.
export const clientCards = [
  {
    name: "Custom Mechanics Ltd",
    category: "Auto Service · Bermuda",
    monogram: "CM",
    image: "https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_800/v1796477769/image_2_reezd3.png",
    metric: "150",
    result: "service bookings every month from always-on booking funnels",
  },
  {
    name: "Nestlé",
    category: "FMCG · Product Launches",
    monogram: "N",
    logo: "/clients/logos/nestle.jpg",
    image: "https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_800/v1796477920/image_3_ponq6v.png",
    metric: "1.5M",
    result: "in sales from local geographic campaigns for new products",
  },
  {
    name: "Pierre Yovanovitch",
    category: "Interior Design · Paris",
    monogram: "PY",
    logo: "/clients/logos/pierre-yovanovitch.png",
    metric: "2 Projects",
    result: "won: Die Walküre opera set design & Beauregard NY gallery",
  },
  {
    name: "Opus Clip",
    category: "SaaS · Video Repurposing",
    monogram: "OC",
    logo: "/clients/logos/opusclip.png",
    image: "/clients/opusclip.webp",
    metric: "14,000+",
    result: "active paid subscribers",
  },
  {
    name: "Achille Salvagni",
    category: "Interior Design · Rome",
    monogram: "AS",
    logo: "/clients/logos/achille-salvagni.png",
    metric: "Palm Beach",
    result: "Worth Avenue atelier project secured through SEO research",
  },
  {
    name: "HeyGen",
    category: "SaaS · AI Avatars",
    monogram: "HG",
    logo: "/clients/logos/heygen.png",
    image: "/clients/heygen.webp",
    metric: "32,000+",
    result: "active Pro accounts",
  },
  {
    name: "Studio Ashby",
    category: "Interior Design · London",
    monogram: "SA",
    logo: "/clients/logos/studio-ashby.png",
    metric: "2 Projects",
    result: "won: Kensington House & One Crown Place",
  },
  {
    name: "Clay",
    category: "SaaS · Lead Research",
    monogram: "C",
    logo: "/clients/logos/clay.png",
    image: "/clients/clay.webp",
    metric: "800+",
    result: "enterprise clients with 70%+ email open rates",
  },
  {
    name: "Harvey AI",
    category: "SaaS · Legal AI",
    monogram: "H",
    logo: "/clients/logos/harvey.png",
    image: "/clients/harvey.webp",
    metric: "Top Law Firms",
    result: "won with white-glove 30-day legal pilots",
  },
  {
    name: "TextYess",
    category: "SaaS · E-commerce",
    monogram: "TY",
    logo: "/clients/logos/textyess.png",
    metric: "1,800+",
    result: "Shopify merchants",
  },
];

// Client logos served from /public/img (resized WebP copies of l1.png … l16.png).
// width/height are the real file sizes so the browser can reserve space before they load.
export const brandLogos = [
  { name: "Ethics Auto", src: "/img/l1.webp", width: 343, height: 176 },
  { src: "/img/l2.webp", width: 176, height: 176 },
  { name: "Dry Platter", src: "/img/l3.webp", width: 183, height: 176 },
  { name: "Ethics Wear", src: "/img/l4.webp", width: 314, height: 176 },
  { name: "Optimate", src: "/img/l5.webp", width: 353, height: 176 },
  { name: "Blossomin", src: "/img/l6.webp", width: 239, height: 176 },
  { name: "Moordit Civil & Mining", src: "/img/l7.webp", width: 420, height: 176 },
  { name: "Chalky's", src: "/img/l8.webp", width: 210, height: 176 },
  { name: "Internal Freedom", src: "/img/l9.webp", width: 136, height: 176 },
  { name: "Legacy Roof", src: "/img/l10.webp", width: 136, height: 176 },
  { name: "Ethics Trade", src: "/img/l11.webp", width: 173, height: 176 },
  { src: "/img/l12.webp", width: 136, height: 176 },
  { src: "/img/l13.webp", width: 176, height: 176 },
  { name: "Sverd", src: "/img/l14.webp", width: 297, height: 176 },
  { name: "Paramount Media", src: "/img/l15.webp", width: 313, height: 176 },
  { name: "R8 International", src: "/img/l16.webp", width: 176, height: 176 },
];

// Numbers are based on what the site itself shows; update them with your own figures any time.
export const stats = [
  { value: 74, suffix: "+", label: "Client Brands" },
  { value: 15, suffix: "+", label: "Services Under One Roof" },
  { value: 24, suffix: "+", label: "Countries Served" },
  { value: 3, suffix: "", label: "Growth Plans" },
];

export const infrastructure = {
  eyebrow: "Everything under one roof",
  title: "Complete infrastructure to grow your business",
  text: "Design, video, websites, search, ads and automation, built by one team that works as an extension of yours. Everything is custom made around your brand, your audience and your goals.",
  // Showcase video (autoplays muted on loop). poster = first frame shown while it loads.
  video:
    "https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1600/v1796479634/619c469f911ac333e104d701_674719b8912200ac1b9f992b_GENFLOW_-_WEB_BANNER_-_1920X900_1_-transcode_j4geis.mp4",
  poster:
    "https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200,so_2/v1796479634/619c469f911ac333e104d701_674719b8912200ac1b9f992b_GENFLOW_-_WEB_BANNER_-_1920X900_1_-transcode_j4geis.jpg",
  checklistTitle: "One team to help you build, manage and scale your brand",
  checklist: [
    "Social media designs that stop the scroll",
    "Video editing & AI-powered reels",
    "Fast, SEO-friendly websites",
    "SEO, GEO & AEO for Google and AI search",
    "Google Business Profile management",
    "Meta & Google ads campaigns",
    "Business automation & AI agents",
    "Content writing for web, ads & blogs",
    "B2B lead generation",
    "White label marketing for agencies",
  ],
};

// "We build and scale brands" bento grid. size: "wide" | "narrow" | "third"
export const bentoServices = [
  { title: "Website Development", text: "Fast, modern and high converting websites built to turn traffic into clients.", image: img("f_webp,q_auto,w_1000", "weblast_qagqie.png"), to: "/websitedevelopment", size: "wide" },
  { title: "Social Media Management", text: "From brand identity to daily posts, visuals that elevate how people see your business.", image: img("f_webp,q_auto,w_800", "ps2_e6w5qy.png"), to: "/socialmediadesign", size: "narrow" },
  { title: "Funnels & Ads", text: "Targeted Meta and Google campaigns that deliver measurable results.", image: img("f_auto,q_auto,w_800", "ads2_evuexe.jpg"), to: "/paid-ads-marketing", size: "narrow" },
  { title: "Business Automation & AI Agents", text: "Automated workflows so your leads, bookings and follow ups run without manual effort.", image: img("f_webp,q_auto,w_1000", "n8n_ofzbfh.png"), to: "/business-automation-ai-agents", size: "wide" },
  { title: "Video & Reels", text: "High retention edits for Instagram, TikTok and YouTube.", image: img("f_webp,q_auto,w_800", "reel_lkjwcy.png"), to: "/videoedit", size: "third" },
  { title: "SEO", text: "Climb Google search results and grow organically.", image: img("f_auto,q_auto,w_800", "seo1_qxm4jp.jpg"), to: "/seo", size: "third" },
  { title: "Influencer Marketing", text: "Creators who match your industry and drive real engagement.", image: img("f_webp,q_auto,w_800", "influencer_xme5gp.png"), to: "/booknow", size: "third" },
];

// Client work (from the MSK Editors knowledge base)
export const caseStudies = [
  { name: "Custom Mechanics Ltd", location: "Auto Service · Bermuda", text: "150 service bookings every month and $600K in revenue in one year, driven by always-on booking funnels.", tags: ["150 Bookings / Month", "$600K / Year"] },
  { name: "Nestlé", location: "FMCG · Product Launches", text: "1.5 million in sales from local geographic campaigns that introduced new products to the right neighbourhoods.", tags: ["1.5M Sales", "New Product Launches"] },
  { name: "EMANS Educational System", location: "Education · Sialkot", text: "Higher student admissions every intake and $900K in added revenue from enrolment campaigns that filled classrooms.", tags: ["More Admissions", "+$900K Revenue"] },
  { name: "Opus Clip", location: "SaaS · Video Repurposing", text: "Grew to 14,000+ active paid subscribers, turning free users into paying customers.", tags: ["14,000+ Paid Subscribers"] },
  { name: "HeyGen", location: "SaaS · AI Avatars", text: "Reached 32,000+ active Pro accounts by turning trial users into long-term subscribers.", tags: ["32,000+ Pro Accounts"] },
  { name: "Clay", location: "SaaS · Lead Research", text: "800+ enterprise clients reached with outreach campaigns hitting 70%+ email open rates.", tags: ["800+ Enterprise Clients", "70%+ Open Rate"] },
  { name: "Harvey AI", location: "SaaS · Legal AI", text: "Won top law firms as clients through white-glove 30-day legal pilots that proved value fast.", tags: ["Top Law Firms Won", "30-Day Pilots"] },
  { name: "TextYess", location: "SaaS · E-commerce", text: "Grew to 1,800+ Shopify merchants actively using the platform.", tags: ["1,800+ Shopify Merchants"] },
  { name: "Pierre Yovanovitch", location: "Interior Design · Paris", text: "Won 2 landmark projects: the Die Walküre opera set design and the Beauregard gallery in New York.", tags: ["2 Projects Won"] },
  { name: "Studio Ashby", location: "Interior Design · London", text: "Won 2 high-end projects: Kensington House and One Crown Place.", tags: ["2 Projects Won"] },
  { name: "Achille Salvagni", location: "Interior Design · Rome", text: "Secured the Palm Beach Worth Avenue atelier project, found through targeted SEO research.", tags: ["Palm Beach Atelier Won"] },
];

export const process = [
  { icon: "audit", title: "Audit", text: "We review your technical health, conversion friction and market positioning before spending a single dollar." },
  { icon: "strategy", title: "Strategy & Build", text: "We design the brand, website, content and funnels around your audience and your goals." },
  { icon: "scale", title: "Launch & Scale", text: "We run the ads, automation and SEO, then optimize every month with clear analytics." },
];

export const portfolio = [
  { title: "Social Media Income", image: img("f_auto,q_auto,w_800", "sm1_vmm98c.jpg"), to: "/social-media-income" },
  { title: "Paid Advertising", image: img("f_auto,q_auto,w_800", "ads4_vzpdzf.jpg"), to: "/paid-ads-marketing" },
  { title: "AI Agents", image: img("f_auto,q_auto,w_800", "ai4_elvtlf.jpg"), to: "/business-automation-ai-agents" },
  { title: "Business Leads", image: img("f_auto,q_auto,w_800", "bus1_o0e9mr.jpg"), to: "/businesslead" },
  { title: "Content Writing", image: img("f_auto,q_auto,w_800", "con1_wtiphw.jpg"), to: "/contentwriting" },
  { title: "Google Business Profile", image: img("f_auto,q_auto,w_800", "gbp1_ag0i7i.jpg"), to: "/google-business-profile-optimization" },
];

export const whiteLabel = {
  eyebrow: "For agencies",
  title: "MSK White Label Marketing",
  text: "Scale your agency's offering without hiring more staff. We deliver social media, content, SEO and ads under your brand, so you can focus on clients while we handle the execution behind the scenes.",
  poster: "https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/3977804-hd_1920_1080_25fps_asmlsq.jpg",
  video: "https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/3977804-hd_1920_1080_25fps_asmlsq.mp4",
};

export const locations = [
  { city: "Bermuda", region: "Hamilton", text: "MSK Editors Office Bermuda", image: img("f_auto,q_auto,w_800", "pexels-fauxels-3184345_nvdiv9.jpg") },
  { city: "Austin", region: "Texas · Service Area", text: "Marketing, SEO, Google Ads and automation for Austin businesses", image: img("f_auto,q_auto,w_800", "pexels-silverkblack-30535623_coyt7e.jpg"), to: "/seo-services-austin" },
  { city: "Worldwide", region: "Remote · Clients Everywhere", text: "Working with brands across the USA, Bermuda and beyond", image: img("f_auto,q_auto,w_800", "pexels-alphaen-31236092_h2wuou.jpg") },
];

export const contact = {
  phone: "+92-3091543115",
  email: "contact@mskeditors.com",
  handle: "@mskeditors",
};
