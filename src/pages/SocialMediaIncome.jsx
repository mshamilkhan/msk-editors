import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /social-media-income
export default function SocialMediaIncome() {
  return (
    <>
      <Helmet>
        <title>
          Social Media Income Generator in Austin, Texas | MSK Editors
        </title>
        <meta
          name="description"
          content="MSK Editors helps businesses and creators in Austin, Texas monetize social media. From content strategy to paid partnerships, we turn your social platforms into a consistent income stream."
        />
        <meta
          name="keywords"
          content="social media income Austin, monetize social media Texas, social media strategy Austin, paid partnerships Austin, social media growth Austin"
        />
        <link
          rel="canonical"
          href="https://www.mskeditors.com/social-media-income-austin"
        />
        <meta
          property="og:title"
          content="Social Media Income Generator in Austin, Texas | MSK Editors"
        />
        <meta
          property="og:description"
          content="Generate income from your social media in Austin, Texas with MSK Editors. We optimize content, strategy, and partnerships for maximum revenue."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.mskeditors.com/social-media-income-austin"
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1200/sm1_vmm98c.jpg"
        />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Social Media Income Generator"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/sm_lzyo9t.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/sm_lzyo9t.mp4"
      />
      <LeftTextTemp
        head1="Monetize"
        head2="Social Media"
        para="we help businesses and creators turn their social media into a real revenue stream. By leveraging strategy, content, and audience engagement, we create opportunities to generate income consistently from your platforms."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/sm1_vmm98c.jpg"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/sm2_xov1zo.jpg"
        post1text="Content that Converts"
        post1para="We design posts, reels, and campaigns specifically to drive sales, leads, or sign-ups. Every piece of content is crafted to capture attention, build trust, and guide your audience toward taking profitable actions."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/sm3_wbkucr.jpg"
        post2text="Paid Partnership & Promotions"
        post2para="We help you unlock revenue through brand partnerships, sponsored content, and promotions. By connecting the right audience with the right offers, your social media channels become an active income-generating tool."
      />
      <LeftTextTemp
        head1="Analytics"
        head2="& Growth Optimization"
        para="Turning social media into income requires strategy and tracking. We monitor engagement, conversion rates, and ROI to refine campaigns, scale successful efforts, and ensure your platforms consistently generate revenue."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/sm4_sutfwg.jpg"
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
