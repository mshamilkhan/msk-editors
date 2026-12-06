import { useRef } from "react";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import BrandsMarquee from "../components/landing/BrandsMarquee";
import LandingFooter from "../components/landing/LandingFooter";
import useReveal from "../components/landing/useReveal";
import StartupHero from "../components/startups/StartupHero";
import StartupResults from "../components/startups/StartupResults";
import StartupCtaBand from "../components/startups/StartupCtaBand";
import StartupPromise from "../components/startups/StartupPromise";
import StartupServices from "../components/startups/StartupServices";
import StartupRoadmap from "../components/startups/StartupRoadmap";
import StartupTestimonials from "../components/startups/StartupTestimonials";
import StartupFaq from "../components/startups/StartupFaq";
import StartupFinalCta from "../components/startups/StartupFinalCta";
import StickyCta from "../components/startups/StickyCta";
import StartupLocal from "../components/startups/StartupLocal";
import StartupCities from "../components/startups/StartupCities";
import { faqs, STARTER_PRICE } from "../data/startups";
import styles from "./Landing.module.css";

const DEFAULT_SEO = {
  title: `Affordable Marketing Agency for Startups | From $${STARTER_PRICE}/month | MSK Editors`,
  description: `A complete growth marketing team for startups: strategy, content, SEO, paid ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`,
};

/**
 * Routes: /startups (general page) and /startups/<city> (pass a `location`
 * from src/data/startupLocations.js to get the city version).
 */
export default function Startups({ location }) {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const ctaRef = useRef(null);
  useReveal(pageRef);

  const seo = location ? location.seo : DEFAULT_SEO;
  const url = `https://mskeditors.com/startups${location ? `/${location.slug}` : ""}`;
  const faqItems = location ? [location.faq, ...faqs] : faqs;

  // FAQ structured data, so Google can show these questions in search results.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className={styles.page} ref={pageRef}>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={url} />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Navbar />
      <main>
        <StartupHero heroRef={heroRef} content={location?.hero} />
        <BrandsMarquee />
        {location && <StartupLocal location={location} />}
        <StartupResults />
        <StartupCtaBand
          title="Want results like these?"
          text="Get a free growth plan for your startup and see exactly where your first (or next) customers will come from."
        />
        <StartupPromise />
        <StartupServices />
        <StartupRoadmap />
        <StartupTestimonials />
        <StartupCtaBand
          title="Start this month, not next quarter"
          text="We plan in week 1 and launch right after. No onboarding fee, no long contract."
        />
        {/* {!location && <StartupCities />} */}
        <StartupFaq items={faqItems} />
        <StartupFinalCta ctaRef={ctaRef} />
      </main>
      <LandingFooter />
      <StickyCta heroRef={heroRef} ctaRef={ctaRef} />
    </div>
  );
}
