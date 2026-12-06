import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /videoedit
export default function VideoEdit() {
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
        title="Video & Reels"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/videoedit_kcsajw.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/videoedit_kcsajw.mp4"
      />
      <LeftTextTemp
        head1="Video"
        head2="Edit"
        para={`we create professional video edits and reels that are designed to perform, not just look good. Our editing focuses on strong hooks, smooth transitions, and clear messaging to keep viewers watching till the end. Every video is optimized for social media algorithms to increase reach and engagement. The goal is simple: more attention, more interaction, and more results for your brand.\r
Our edits are result-driven, helping you increase watch time, followers, and customer actions.`}
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/gorillavideo_kgdbvg.png"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/vidpost1_ue8mqx.jpg"
        post1text="Attention Grabbing"
        post1para="Every edit is designed to hold attention, tell your story clearly, and push viewers to take action."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/vidpost2_dmf8ni.jpg"
        post2text="Performance-Focused"
        post2para="Our AI-generated reels are built to boost visibility, engagement, and conversions—helping you grow faster with less effort."
      />
      <LeftTextTemp
        head1="AI Video"
        head2="Reels"
        para={`We use advanced AI tools to generate high-quality reels quickly and consistently for your business. These AI-powered reels are crafted around trends, audience behavior, and platform performance. This allows you to post more content without compromising quality or branding.\r
Each reel is designed with a result-focused approach to boost visibility, engagement, and conversions at scale.`}
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/reel_lkjwcy.png"
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
