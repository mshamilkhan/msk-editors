import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import Pricing from "../components/Pricing/Pricing";
import Faq from "../components/Faq/Faq";
import Testimonials from "../components/Testimonials/Testimonials";
import Footer from "../components/Footer/Footer";

// Route: /pricing
const PricingPage = () => (
  <>
    <Helmet>
      <title>Pricing & Marketing Plans | MSK Editors</title>
      <meta name="description" content="Compare MSK Editors marketing plans for social media, video, websites, SEO and paid ads. Clear monthly pricing for growing businesses." />
      <link rel="canonical" href="https://mskeditors.com/pricing" />
      <meta property="og:title" content="Pricing & Marketing Plans | MSK Editors" />
      <meta property="og:description" content="Compare MSK Editors marketing plans for social media, video, websites, SEO and paid ads. Clear monthly pricing for growing businesses." />
      <meta property="og:url" content="https://mskeditors.com/pricing" />
    </Helmet>
    <Navbar />
    <Pricing />
    <Faq />
    <Testimonials />
    <Footer />
  </>
);

export default PricingPage;
