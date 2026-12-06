import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /socialmediadesign
export default function SocialMediaDesign() {
  return (
    <>
      <Helmet>
        <title>
          Social Media Design Services in Austin, Texas | MSK Editors
        </title>
        <meta
          name="description"
          content="MSK Editors provides professional social media design services in Austin, Texas. Boost engagement, visibility, and conversions with premium, attention-grabbing visuals for your brand."
        />
        <meta
          name="keywords"
          content="social media design Austin, graphic design Austin, social media creatives Texas, social media graphics Austin, social media marketing Austin"
        />
        <link
          rel="canonical"
          href="https://www.mskeditors.com/social-media-design-austin"
        />
        <meta
          property="og:title"
          content="Social Media Design Services in Austin, Texas | MSK Editors"
        />
        <meta
          property="og:description"
          content="MSK Editors creates professional social media designs in Austin, Texas that drive engagement, attract followers, and boost conversions."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.mskeditors.com/social-media-design-austin"
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/ps2_e6w5qy.png"
        />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Social Media Designs"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/water_td9ruk.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/water_td9ruk.mp4"
      />
      <LeftTextTemp
        head1="Graphic"
        head2="Design"
        para="At MSK Editors, we provide professional graphic design services in Texas that help brands stand out and connect with their audience. From logos and brand identity to social media creatives, marketing materials, and website visuals, we design with one clear goal: make your business look premium and trustworthy. Like MSK Editors no other marketing and design company designing creatives."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/ps2_e6w5qy.png"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/one_c0tyxb.jpg"
        post1text="Result Driven Designs"
        post1para="We create social media designs that boost reach, engagement, and visibility. Every post is made to stop the scroll and get results."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/two_esbicz.jpg"
        post2text="Conversion-Focused"
        post2para="Our designs are built to generate clicks, leads, and sales. Each visual guides users toward action, not just likes."
      />
      <LeftTextTemp
        head1="Social Media"
        head2="Design"
        para="We create impactful social media designs that help businesses grow. From attention-grabbing posts to brand-consistent visuals, every design is crafted to increase engagement, attract followers, and drive real results. Our goal is to turn your social media into a powerful tool that not only looks professional but also boosts leads and sales."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/ps3_ftihgb.png"
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
