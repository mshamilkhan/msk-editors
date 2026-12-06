# MSK Editors – React source

React + Vite source for **mskeditors.com**, rebuilt from the production `dist` build.
It renders the same pages, styles and animations as the original build.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # serve the production build
```

Deploy the `dist/` folder exactly as before. Your server must keep sending every route to `index.html` (single-page-app fallback).

## Stack

React 19.2 · React Router 7.9 · GSAP 3.13 (+ ScrollTrigger) · react-helmet · react-hot-toast · lucide-react · Spline (`@splinetool/react-spline`)

## Structure

```
index.html
public/                      static files served from the site root
  logo.png, logo2.png        logo + favicon
  l1.png … l16.png           client logos (LogoScroller)
  gd.png, SEO.png, …         service icons (ChooseUs)
  man1.png, woman1/2.png     testimonial photos
  robots.txt, sitemap.xml, llms.txt, privacy_policy/
src/
  main.jsx                   entry point
  App.jsx                    all routes
  data/faqs.js               FAQ questions and answers
  data/landing.js            all landing page content
  assets/diamond.png         pricing card icon
  components/
    landing/                 sections of the new home page (see below)
    Navbar/                  top navigation (incl. Blogs) + mobile menu + services dropdown
    Hero/                    home page "MAKE YOUR BUSINESS A BRAND" hero
    Robot/                   Spline 3D robot background (desktop only, lazy)
    TCDText/                 scroll-filled outline headline
    GsapService/             full-screen service panels
    LogoScroller/            "Our Clients" logo marquee
    ChooseUs/                "Our Services" card grid
    LeftTextTemp/            text + image section (image on the right)
    RightTextTemp/           image + text section (image on the left)
    PostShowcase/            two image cards with overlay text
    VideoHero/               full-screen video header used on service pages
    Pricing/                 pricing cards, PlanIcon, PaymentModal
    Faq/                     FAQ accordion (headingAs="h1" on service pages)
    Testimonials/
    BookNowForm/             booking form (posts to the Vercel email API)
    Footer/
  pages/
    Landing.jsx              new home page (/)
    Home.jsx                 previous home page (kept, not routed)
    BookNow.jsx, PricingPage.jsx
    SocialMediaDesign.jsx, VideoEdit.jsx, WebsiteDevelopment.jsx, … (one file per route)
    *Austin.jsx              Austin / Texas landing pages
```

Every component keeps its styles in a co-located `*.module.css` file (CSS Modules).
Some of these files also contain global rules (`body`, `img`, `h2`, `:root` …), and the page relies on them.
Keep the import order in `App.jsx` as it is, so these rules apply in the same order as the original build.

To add a service page: copy any file in `src/pages/`, change the text, images and `<Helmet>` tags, then add a `<Route>` in `App.jsx`.

## Landing page (home, `/`)

The home page is `src/pages/Landing.jsx`. It is built from the sections in `src/components/landing/`:

| Section | Component |
| --- | --- |
| Hero "Make Your Business A Brand" | `LandingHero` |
| Scrolling work cards | `WorkMarquee` |
| Client logo strip | `BrandsMarquee` |
| "Our numbers" counters | `Stats` |
| "Complete infrastructure" + checklist | `Infrastructure` |
| "We build and scale brands" grid | `ServicesBento` |
| Recent clients / case studies | `CaseStudies` |
| "From audit to brand" steps | `Process` |
| "Services that deliver" image grid | `Portfolio` |
| White label video | `WhiteLabelVideo` |
| "Local focus, global reach" | `Locations` |
| "Book an intro call" | `ContactCta` |
| Footer | `LandingFooter` |

**All landing text, images, numbers and links live in `src/data/landing.js`.** Edit that file to change content.
The numbers in `stats` come from what the site already shows (16 client logos, 10+ services, clients in 3 countries, 3 plans). Replace them with your own figures when you have them.

The previous home page (`src/pages/Home.jsx`, with the 3D robot) is still in the project but not routed.
To bring it back, change the `/` route in `App.jsx` to `<Home />`.

**Blogs:** the main navbar (all pages) and the landing footer link to https://mskeditors.com/blogs.

## Notes from the conversion

- **Fixed:** `/contentwriting` used `<Helmet>` without importing it, so the original page crashed with a blank screen. The import has been added, so the page now renders.
- **Unchanged on purpose (same as the original):**
  - The booking form calls `toast.success/error`, but no `<Toaster />` is rendered, so no message pops up.
    To show messages, add `import { Toaster } from "react-hot-toast"` and `<Toaster />` in `App.jsx`.
  - The text-template animations target `.text h1 span`, but their headings are `h2`, so that part of the animation never runs.
    GSAP logs "target not found" warnings in dev mode.
  - `Pricing.module.css` contains a global `img { width: 5rem; height: 5rem }` rule that affects images site-wide.
  - The payment modal exists, but nothing opens it; every "Buy Now" button links to `/booknow`.
