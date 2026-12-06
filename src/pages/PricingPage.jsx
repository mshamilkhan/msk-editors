import Navbar from "../components/Navbar/Navbar";
import Pricing from "../components/Pricing/Pricing";
import Faq from "../components/Faq/Faq";
import Testimonials from "../components/Testimonials/Testimonials";
import Footer from "../components/Footer/Footer";

// Route: /pricing
const PricingPage = () => (
  <>
    <Navbar />
    <Pricing />
    <Faq />
    <Testimonials />
    <Footer />
  </>
);

export default PricingPage;
