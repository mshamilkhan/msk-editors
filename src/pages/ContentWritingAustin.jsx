import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /content-writing-austin
export default function ContentWritingAustin() {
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
        title="Content Writing in Austin, Texas"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/content_f4zoes.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/content_f4zoes.mp4"
      />
      <LeftTextTemp
        head1="Content"
        head2="Writing"
        para={`At MSK Editors in Austin, Texas, we specialize in creating clear, engaging, and SEO-optimized content that helps local businesses attract, inform, and convert their audience. 
        Our professional writers understand the Austin market, crafting content that resonates with your target customers while improving search engine rankings. From website pages and blog posts to social media copy, every word is written to capture attention and drive action. 
        By focusing on local keywords, search intent, and high-quality storytelling, we ensure your brand is visible to customers actively looking for your services in Austin.`}
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/con1_wtiphw.jpg"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/con3_gwa8eo.jpg"
        post1text="SEO-Focused"
        post1para="Our content targets the right keywords and search intent for businesses in Austin, Texas. By implementing local SEO strategies, we increase your website's visibility, drive organic traffic, and attract customers who are actively searching for your products and services."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/con4_krjtam.jpg"
        post2text="Conversion-Oriented"
        post2para="Every piece of copy is designed to guide readers toward action. Whether your goal is to get Austin-based clients to contact you, book your service, or make a purchase, our writing encourages engagement and maximizes conversions."
      />
      <LeftTextTemp
        head1="Brand"
        head2="Messaging"
        para="MSK Editors ensures your content maintains a professional, trustworthy, and consistent voice across all platforms. From website pages to blogs and social media posts, we help Austin businesses build credibility and connect with local customers. Our writers craft compelling messages that highlight your brand values, services, and unique selling points, ensuring your audience trusts and chooses your business over competitors."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/con2_gtf053.jpg"
      />
      <LeftTextTemp
        head1="Local"
        head2="Expertise"
        para={`We know Austin, Texas. Our content writing services go beyond generic copy to include local insights, trends, and references that resonate with your community. By incorporating localized keywords and examples relevant to Austin businesses and residents, we help your brand stand out in local search results. Our approach combines SEO best practices with storytelling that appeals to the heart of your target audience, increasing engagement, trust, and ultimately, conversions. 
        We also ensure all content is optimized for mobile users, fast loading times, and accessibility, which improves user experience and search engine rankings. Whether you run a tech startup, restaurant, or service-based business in Austin, our content positions your brand as a leader in your niche.`}
        image=""
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
