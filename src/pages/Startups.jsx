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
import { faqs } from "../data/startups";
import styles from "./Landing.module.css";

// FAQ structured data, so Google can show these questions in search results.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

// Route: /startups  (landing page for startups)
export default function Startups() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const ctaRef = useRef(null);
  useReveal(pageRef);

  return (
    <div className={styles.page} ref={pageRef}>
      <Helmet>
        <title>Affordable Marketing Agency for Startups | From $480/month | MSK Editors</title>
        <meta
          name="description"
          content="A complete growth marketing team for startups: strategy, content, SEO, paid ads and lead generation from $480/month. No onboarding fee, no yearly contract."
        />
        <link rel="canonical" href="https://mskeditors.com/startups" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Navbar />
      <main>
        <StartupHero heroRef={heroRef} />
        <BrandsMarquee />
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
        <StartupFaq />
        <StartupFinalCta ctaRef={ctaRef} />
      </main>
      <LandingFooter />
      <StickyCta heroRef={heroRef} ctaRef={ctaRef} />
    </div>
  );
}
