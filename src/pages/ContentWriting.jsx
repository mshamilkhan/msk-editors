import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /contentwriting
export default function ContentWriting() {
  return (
    <>
      <Helmet>
        <title>Content Writing Services in Austin, Texas | MSK Editors</title>
        <meta
          name="description"
          content="Professional content writing services in Austin, Texas. MSK Editors provides SEO-optimized, engaging, and conversion-focused content for websites, blogs, and social media to help businesses attract and convert local customers."
        />
        <meta
          name="keywords"
          content="Austin content writing, SEO content Austin, professional copywriting Texas, content marketing Austin, website content writing"
        />
        <link
          rel="canonical"
          href="https://www.mskeditors.com/content-writing"
        />
        <meta
          property="og:title"
          content="Content Writing Services in Austin, Texas | MSK Editors"
        />
        <meta
          property="og:description"
          content="Engaging, SEO-optimized, and conversion-focused content writing services in Austin, Texas."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.mskeditors.com/content-writing"
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1200/con1_wtiphw.jpg"
        />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Content Writing"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/content_f4zoes.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/content_f4zoes.mp4"
      />
      <LeftTextTemp
        head1="Content"
        head2="Writing"
        para="At MSK Editors, we create clear, engaging, and SEO-optimized content that helps businesses attract, inform, and convert their audience. Our content is written to rank on Google while keeping readers interested and ready to take action."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/con1_wtiphw.jpg"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/con3_gwa8eo.jpg"
        post1text="SEO-Focused"
        post1para="We write content that targets the right keywords, search intent, and local audience. This helps your website gain visibility, drive organic traffic, and bring in customers who are actively searching for your services."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/con4_krjtam.jpg"
        post2text="Conversion Oriented"
        post2para="Our copy is crafted to guide readers toward action—whether it’s contacting you, booking a service, or making a purchase. Every word is written with one goal in mind: turning readers into leads."
      />
      <LeftTextTemp
        head1="Brand"
        head2="Messaging"
        para="We ensure your content sounds professional, trustworthy, and consistent across all platforms. From website pages to blogs and social content, we maintain a strong brand voice that builds trust and credibility."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/con2_gtf053.jpg"
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
