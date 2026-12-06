import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /web-development-web-design-in-texas
export default function WebDevelopmentTexas() {
  return (
    <>
      <Helmet>
        <title>Texas Web Development & Web Design Company | MSK Editors</title>
        <meta name="description" content="Texas web development and web design for small business, industrial and multilingual websites across Austin, San Antonio, Midland and East Texas." />
        <link rel="canonical" href="https://mskeditors.com/web-development-web-design-in-texas" />
        <meta property="og:title" content="Texas Web Development & Web Design Company | MSK Editors" />
        <meta property="og:description" content="Texas web development and web design for small business, industrial and multilingual websites across Austin, San Antonio, Midland and East Texas." />
        <meta property="og:url" content="https://mskeditors.com/web-development-web-design-in-texas" />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Custom Website Development Company in Texas"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/webhero_coaz6s.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/webhero_coaz6s.mp4"
      />
      <LeftTextTemp
        head1="Website Development"
        head2="Company in Austin"
        para="Our Texas web development services are designed to help businesses across Austin, San Antonio, Midland, and East Texas build fast, secure, and scalable websites. As a trusted website developer for small business owners, we focus on creating conversion-driven websites that attract local traffic and turn visitors into customers. Whether you need a corporate site, service website, or a fully custom solution, our team understands the local Texas market and its competitive landscape. From responsive layouts to performance optimization, every website is built to meet modern standards and local search expectations. Businesses looking for reliable Texas web development benefit from our experience in building SEO-friendly structures, clean code, and mobile-first designs. We work closely with clients to understand their goals, audience, and industry requirements, ensuring the final product aligns with their brand and business objectives. Our approach combines design, development, and optimization to deliver long-term value for businesses across Texas cities."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/web2_cbilp8.png"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/webpost1_ztmru6.png"
        post1text="Austin SEO Consultant–Driven"
        post1para="From site architecture and page speed to keyword-optimized content and technical SEO, every element is carefully planned. Businesses in competitive markets like Austin need more than just a visually appealing website—they need a platform that attracts organic traffic and converts users. Our team ensures your website is optimized for location-based searches, helping you reach customers searching for services in Austin, San Antonio, Midland, and East Texas."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/webpost2_vic41x.png"
        post2text="Web Development Company for Multilingual & Industry-Specific Websites"
        post2para="As a professional web development company for multilingual websites, we help Texas businesses reach diverse audiences effectively. Our solutions support multiple languages, regional targeting, and seamless user experiences across different demographics. In addition, we specialize in industrial web development, creating robust websites for manufacturing, logistics, construction, and B2B industries."
      />
      <LeftTextTemp
        head1="Texas Web Design"
        head2="For Small Business"
        para="We provide localized web design solutions tailored for businesses across East Texas, Midland, and San Antonio. Our East Texas web design services focus on helping local businesses establish a strong digital presence, while our Midland Texas web design solutions support growing industries and service providers. For businesses in South Texas, our San Antonio Texas web design services deliver modern, user-friendly websites optimized for local searches. As a trusted website developer for small business owners, we understand budget constraints and growth goals. Our websites are designed to be easy to manage, SEO-friendly, and scalable as your business grows. By combining local market knowledge with proven design and development practices, we help Texas businesses compete effectively in their regions and attract more customers online."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_1000/weblast_qagqie.png"
      />
      <Faq />
      <BookNowForm />
      <Footer />
    </>
  );
}
