import { useRef } from "react";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import LandingHero from "../components/landing/LandingHero";
import WorkMarquee from "../components/landing/WorkMarquee";
import BrandsMarquee from "../components/landing/BrandsMarquee";
import Stats from "../components/landing/Stats";
import Infrastructure from "../components/landing/Infrastructure";
import ServicesBento from "../components/landing/ServicesBento";
import CaseStudies from "../components/landing/CaseStudies";
import Process from "../components/landing/Process";
import Portfolio from "../components/landing/Portfolio";
import WhiteLabelVideo from "../components/landing/WhiteLabelVideo";
import Locations from "../components/landing/Locations";
import ContactCta from "../components/landing/ContactCta";
import LandingFooter from "../components/landing/LandingFooter";
import useReveal from "../components/landing/useReveal";
import styles from "./Landing.module.css";

// Route: /  (new landing page)
export default function Landing() {
  const pageRef = useRef(null);
  useReveal(pageRef);

  return (
    <div className={styles.page} ref={pageRef}>
      <Helmet>
        <title>MSK Editors | Marketing & Business Development Agency In Bermuda and Texas </title>
        <meta
          name="description"
          content="MSK Editors helps businesses become brands with social media design, video editing, website development, SEO, paid ads and AI automation."
        />
        <link rel="canonical" href="https://mskeditors.com/" />
      </Helmet>
      <Navbar />
      <main>
        <LandingHero />
        <WorkMarquee />
        <BrandsMarquee />
        <Stats />
        <Infrastructure />
        <ServicesBento />
        <CaseStudies />
        <Process />
        {/* <Portfolio /> */}
        <WhiteLabelVideo />
        <Locations />
        <ContactCta />
      </main>
      <LandingFooter />
    </div>
  );
}
