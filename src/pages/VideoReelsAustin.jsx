import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /video-reels-austin
export default function VideoReelsAustin() {
  return (
    <>
      <Helmet>
        <title>
          Video Editing & Reels Services in Austin, Texas | MSK Editors
        </title>
        <meta
          name="description"
          content="MSK Editors provides professional video editing and AI-powered reels services in Austin, Texas. Boost engagement, reach, and conversions with high-performing videos for social media and marketing."
        />
        <meta
          name="keywords"
          content="video editing Austin, social media reels Austin, AI video reels Austin, professional video edits Texas, social media content Austin"
        />
        <link
          rel="canonical"
          href="https://www.mskeditors.com/video-reels-austin"
        />
        <meta
          property="og:title"
          content="Video Editing & Reels Services in Austin, Texas | MSK Editors"
        />
        <meta
          property="og:description"
          content="Professional video edits and AI-generated reels in Austin, Texas by MSK Editors. Maximize social media engagement and conversions."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.mskeditors.com/video-reels-austin"
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/gorillavideo_kgdbvg.png"
        />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Video Editing & Reels Services in Austin, Texas"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/videoedit_kcsajw.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/videoedit_kcsajw.mp4"
      />
      <LeftTextTemp
        head1="Video"
        head2="Editing"
        para="MSK Editors provides professional video editing services in Austin, Texas. We create videos and reels that perform, not just look good. Our edits focus on strong hooks, smooth transitions, and clear messaging to keep viewers engaged until the end. Each video is optimized for social media algorithms to increase reach and interaction. Our approach is result-driven, helping you increase watch time, followers, and customer actions."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/gorillavideo_kgdbvg.png"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/vidpost1_ue8mqx.jpg"
        post1text="Attention-Grabbing Edits"
        post1para="Every video we edit is designed to capture attention, tell your brand story clearly, and guide viewers toward action. By analyzing Austin audience trends and engagement patterns, we create content that resonates locally and drives measurable results."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/vidpost2_dmf8ni.jpg"
        post2text="Performance-Focused Reels"
        post2para="Our AI-powered reels are optimized for maximum visibility, engagement, and conversions. Using data-driven insights and trend analysis, we ensure your social media content performs well, helping Austin businesses grow faster with less effort."
      />
      <LeftTextTemp
        head1="AI Video"
        head2="Reels"
        para="We use advanced AI tools to generate high-quality reels quickly and consistently. These AI-powered reels are crafted around trends, audience behavior, and platform performance to ensure relevance and engagement. Our Austin-focused strategy ensures your reels attract local followers, increase engagement, and convert viewers into leads and customers. With MSK Editors, your social media content is scalable, result-oriented, and aligned with your brand identity."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/reel_lkjwcy.png"
      />
      <LeftTextTemp
        head1="Austin"
        head2="Video Marketing Success"
        para={`MSK Editors helps Austin businesses and creators leverage video content to achieve business growth. 
        Our team combines creative video editing, AI-generated reels, and data-driven insights to ensure every video delivers impact. 
        We track performance metrics, analyze audience engagement, and optimize content strategy for local reach. 
        With consistent, high-quality video production, your social media channels become powerful marketing tools, increasing brand awareness, engagement, and conversions across platforms.`}
        image=""
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
