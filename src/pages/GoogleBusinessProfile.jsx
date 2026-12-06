import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /google-business-profile-optimization
export default function GoogleBusinessProfile() {
  return (
    <>
      <Helmet>
        <title>
          Google Business Profile Optimization in Austin, Texas | MSK Editors
        </title>
        <meta
          name="description"
          content="MSK Editors provides professional Google Business Profile Optimization services in Austin, Texas. Boost your local visibility, map rankings, and customer engagement with our expert GBPO strategies."
        />
        <meta
          name="keywords"
          content="Google Business Profile Austin, Google Business Optimization Texas, local SEO Austin, Google Maps SEO Austin, GBPO services Austin"
        />
        <link
          rel="canonical"
          href="https://mskeditors.com/google-business-profile-austin"
        />
        <meta
          property="og:title"
          content="Google Business Profile Optimization in Austin, Texas | MSK Editors"
        />
        <meta
          property="og:description"
          content="Boost local visibility and customer engagement in Austin, Texas with our Google Business Profile Optimization (GBPO) services."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.mskeditors.com/google-business-profile-austin"
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1200/gbp1_ag0i7i.jpg"
        />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Google Profile Optimization-GBPO"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/gbp_mljjxq.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/gbp_mljjxq.mp4"
        preload="none"
      />
      <LeftTextTemp
        head1="Google Business"
        head2="Optimization"
        para="Your Google Business Profile is often the first impression customers have of your business. At MSK Editors, we optimize every detail of your profile to increase visibility, trust, and customer actions. A fully optimized profile helps you get more calls, direction requests, and inquiries without spending on ads."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/gbp1_ag0i7i.jpg"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/gbp2_kzkwvz.jpg"
        post1text="Dominate Local Search & Map"
        post1para="We position your business to appear where buyers are already searching—Google Search and Maps. By optimizing keywords, services, categories, and location signals, we help your business stand out from competitors and capture high-intent traffic."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/gbp3_qryxhp.jpg"
        post2text="First Page Ranking"
        post2para="People trust reviews more than ads. We help you generate, manage, and respond to reviews in a way that builds authority and confidence which helps you to become visible on first page. Strong reviews not only improve rankings but also push customers to choose you over others."
      />
      <LeftTextTemp
        head1="Growth"
        head2="Trigger"
        para="An active profile ranks better. We keep your profile fresh with regular posts, updates, images, and insights that signal relevance to Google. Everything is tracked and optimized to increase visibility, clicks, calls, and real customer actions."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/gbp4_pyrykc.jpg"
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
