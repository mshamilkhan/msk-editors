import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /social-media-design-austin
export default function SocialMediaDesignAustin() {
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
        title="Social Media Design Services in Austin, Texas"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/water_td9ruk.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/water_td9ruk.mp4"
      />
      <LeftTextTemp
        head1="Graphic"
        head2="Design"
        para={`MSK Editors offers professional graphic and social media design services in Austin, Texas. 
        We help brands stand out with visually stunning and brand-consistent designs for social media, websites, marketing materials, and more. 
        From logos to social media creatives, each design is crafted to look premium, professional, and trustworthy. 
        Our Austin-based team understands local trends and audience behavior to create visuals that engage, attract followers, and generate leads.`}
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/ps2_e6w5qy.png"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/one_c0tyxb.jpg"
        post1text="Result-Driven Designs"
        post1para="Our social media graphics are designed to maximize reach, engagement, and visibility for Austin businesses. Each visual is tailored to capture attention and communicate your brand’s message effectively, ensuring measurable results and ROI."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/two_esbicz.jpg"
        post2text="Conversion-Focused Creatives"
        post2para="We design posts that not only look great but drive conversions. Every social media creative is built to guide users toward meaningful actions like signing up, purchasing, or contacting your business. Our Austin-centric approach ensures content resonates with local audiences."
      />
      <LeftTextTemp
        head1="Social Media"
        head2="Design"
        para={`MSK Editors specializes in impactful social media design that fuels business growth in Austin, Texas. 
        From attention-grabbing posts to brand-consistent visuals, our designs are optimized to increase engagement, attract followers, and drive sales. 
        We integrate data-driven insights, audience behavior, and local trends to create a cohesive visual strategy that makes your social media a powerful marketing tool.`}
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/ps3_ftihgb.png"
      />
      <LeftTextTemp
        head1="Austin"
        head2="Social Media Success"
        para={`With MSK Editors, Austin businesses can transform their social media presence into a growth engine. 
        We combine creative design, brand consistency, and strategic planning to help you stand out in the local market. 
        Our team monitors trends, engagement metrics, and audience insights to continuously optimize social media visuals for maximum impact. 
        By crafting posts that resonate with local followers and maintaining a strong brand identity, your social media accounts generate higher engagement, better lead conversions, and measurable business results.`}
        image=""
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
