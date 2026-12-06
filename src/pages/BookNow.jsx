import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Faq from "../components/Faq/Faq";
import Testimonials from "../components/Testimonials/Testimonials";
import Footer from "../components/Footer/Footer";

// Route: /booknow
const BookNow = () => (
  <>
    <Helmet>
      <title>Book a Free Strategy Call | MSK Editors</title>
      <meta name="description" content="Book a free strategy call with MSK Editors. Tell us about your business and get a clear growth plan for SEO, paid ads, content and lead generation." />
      <link rel="canonical" href="https://mskeditors.com/booknow" />
      <meta property="og:title" content="Book a Free Strategy Call | MSK Editors" />
      <meta property="og:description" content="Book a free strategy call with MSK Editors. Tell us about your business and get a clear growth plan for SEO, paid ads, content and lead generation." />
      <meta property="og:url" content="https://mskeditors.com/booknow" />
    </Helmet>
    <Navbar />
    <BookNowForm titleAs="h1" />
    <Faq />
    <Testimonials />
    <Footer />
  </>
);

export default BookNow;
