import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /paid-ads-marketing
export default function PaidAdsMarketing() {
  return (
    <>
      <Helmet>
        <title>Paid Ads Marketing | Google & Meta Ads Agency | MSK Editors</title>
        <meta name="description" content="Google and Meta ad campaigns built for leads and sales, not just clicks. MSK Editors plans, launches and optimizes paid ads for a strong return." />
        <link rel="canonical" href="https://mskeditors.com/paid-ads-marketing" />
        <meta property="og:title" content="Paid Ads Marketing | Google & Meta Ads Agency | MSK Editors" />
        <meta property="og:description" content="Google and Meta ad campaigns built for leads and sales, not just clicks. MSK Editors plans, launches and optimizes paid ads for a strong return." />
        <meta property="og:url" content="https://mskeditors.com/paid-ads-marketing" />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Paid Adertising & Campaigns"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/ads_xan3vo.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/ads_xan3vo.mp4"
      />
      <LeftTextTemp
        head1="Paid Ads &"
        head2="Campaigns"
        para="We create and manage paid ad campaigns that are built to generate leads, sales, and measurable growth. Every campaign is planned with clear goals, smart targeting, and strong creatives to ensure your budget delivers real returns—not wasted clicks."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/ads4_vzpdzf.jpg"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/ads2_evuexe.jpg"
        post1text="Google Search & Display Ads"
        post1para="We run performance-focused ads on Meta platforms that stop the scroll and drive action. From audience targeting to creatives and copy, each ad is optimized to increase reach, engagement, and conversions while keeping costs under control."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/ads3_qrzhxt.jpg"
        post2text="Data Driven Optimization"
        post2para="Ads improve with data. We continuously track performance, test creatives, refine targeting, and scale what works. This ensures your campaigns get better over time, delivering consistent growth and a stronger return on investment."
      />
      <LeftTextTemp
        head1="Meta &"
        head2="Instagram Ads"
        para="We run performance-focused ads on Meta platforms that stop the scroll and drive action. From audience targeting to creatives and copy, each ad is optimized to increase reach, engagement, and conversions while keeping costs under control."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/ads5_dynguz.jpg"
      />
      <Faq />
      <BookNowForm />
      <Footer />
    </>
  );
}
