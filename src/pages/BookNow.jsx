import Navbar from "../components/Navbar/Navbar";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Faq from "../components/Faq/Faq";
import Testimonials from "../components/Testimonials/Testimonials";
import Footer from "../components/Footer/Footer";

// Route: /booknow
const BookNow = () => (
  <>
    <Navbar />
    <BookNowForm />
    <Faq />
    <Testimonials />
    <Footer />
  </>
);

export default BookNow;
