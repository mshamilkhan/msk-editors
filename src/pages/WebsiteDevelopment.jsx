import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /websitedevelopment
export default function WebsiteDevelopment() {
  return (
    <>
      <Helmet>
        <title>Custom Website Development Company | MSK Editors</title>
        <meta name="description" content="Fast, SEO-ready custom websites built to turn visitors into customers. MSK Editors designs and develops business websites and landing pages." />
        <link rel="canonical" href="https://mskeditors.com/websitedevelopment" />
        <meta property="og:title" content="Custom Website Development Company | MSK Editors" />
        <meta property="og:description" content="Fast, SEO-ready custom websites built to turn visitors into customers. MSK Editors designs and develops business websites and landing pages." />
        <meta property="og:url" content="https://mskeditors.com/websitedevelopment" />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Custom Website Development Company"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/webhero_coaz6s.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/webhero_coaz6s.mp4"
      />
      <LeftTextTemp
        head1="Website"
        head2="Development"
        para="At MSK Editors, we build fast, modern, and conversion-focused websites for businesses in Texas. Our websites are designed to load quickly, look professional, and guide visitors toward taking action. From service websites to landing pages, we focus on clean UI, smooth user experience, and strong structure. Every website is mobile-responsive, SEO-friendly, and built to help you rank higher and generate consistent leads."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/web2_cbilp8.png"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/webpost1_ztmru6.png"
        post1text="SEO Optimized"
        post1para="Built with clean code, fast loading speed, and on-page SEO to improve Google rankings and local visibility in Texas."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/webpost2_vic41x.png"
        post2text="Clicks to Sale"
        post2para="Layouts and user flow designed to increase inquiries, bookings, and sales not just traffic."
      />
      <LeftTextTemp
        head1="Business"
        head2="Growth"
        para="We don’t just create websites we build digital platforms that work as sales tools for your business. Each website is strategically structured to build trust, explain your services clearly, and convert visitors into customers. Our goal is to help your business grow online with a website that delivers measurable results."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_1000/weblast_qagqie.png"
      />
      <Faq />
      <BookNowForm />
      <Footer />
    </>
  );
}
