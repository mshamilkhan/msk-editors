import { lazy, Suspense, useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";

// Below-the-fold sections are lazy loaded
const Robot = lazy(() => import("../components/Robot/Robot"));
const TCDText = lazy(() => import("../components/TCDText/TCDText"));
const GsapService = lazy(() => import("../components/GsapService/GsapService"));
const LogoScroller = lazy(() => import("../components/LogoScroller/LogoScroller"));
const ChooseUs = lazy(() => import("../components/ChooseUs/ChooseUs"));
const LeftTextTemp = lazy(() => import("../components/LeftTextTemp/LeftTextTemp"));
const RightTextTemp = lazy(() => import("../components/RightTextTemp/RightTextTemp"));
const Faq = lazy(() => import("../components/Faq/Faq"));
const Testimonials = lazy(() => import("../components/Testimonials/Testimonials"));
const Footer = lazy(() => import("../components/Footer/Footer"));
const BookNowForm = lazy(() => import("../components/BookNowForm/BookNowForm"));
const Pricing = lazy(() => import("../components/Pricing/Pricing"));

// Route: /
const Home = () => {
  const [showRobot, setShowRobot] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // The 3D robot is only used on large screens
  useEffect(() => {
    if (window.innerWidth > 1024) setIsDesktop(true);
  }, []);

  // Mount the robot once the browser is idle
  useEffect(() => {
    if (!isDesktop) return;
    const show = () => setShowRobot(true);
    if ("requestIdleCallback" in window) {
      requestIdleCallback(show, { timeout: 3000 });
    } else {
      setTimeout(show, 2500);
    }
  }, [isDesktop]);

  // Prefetch the robot chunk shortly after load
  useEffect(() => {
    setTimeout(() => {
      import("../components/Robot/Robot");
    }, 1500);
  }, []);

  return (
    <>
      <Helmet>
        <title>MSK Editors | Creative Growth & Marketing Agency</title>
        <meta name="description" content="Creative growth & marketing agency" />
      </Helmet>

      <Navbar />

      {showRobot && isDesktop && (
        <Suspense fallback={<div style={{ height: 300 }} />}>
          <Robot />
        </Suspense>
      )}

      <Hero />

      <Suspense fallback={<div style={{ padding: 40 }}>Loading…</div>}>
        <TCDText />
        <GsapService />
        <LogoScroller />
        <ChooseUs />
        <LeftTextTemp
          head1="Influencer"
          head2="Marketing"
          para="We connect you with creators who match your industry and drive real engagement."
          image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_1000/influencer_xme5gp.png"
        />
        <RightTextTemp
          head1="Business"
          head2="Automation"
          para="Smart systems that automate workflows and scale your business."
          image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_1000/n8n_ofzbfh.png"
        />
        <Pricing />
        <Faq />
        <Testimonials />
        <BookNowForm />
        <Footer />
      </Suspense>
    </>
  );
};

export default Home;
