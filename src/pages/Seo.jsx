import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /seo
export default function Seo() {
  return (
    <>
      <Helmet>
        <title>SEO Services in Austin, Texas | MSK Editors</title>
        <meta
          name="description"
          content="MSK Editors offers professional SEO services in Austin, Texas. Improve your search engine rankings, attract local customers, and grow your business with our expert SEO strategies."
        />
        <meta
          name="keywords"
          content="SEO Austin, search engine optimization Austin, local SEO Texas, website SEO Austin, SEO services Austin"
        />
        <link
          rel="canonical"
          href="https://www.mskeditors.com/seo-services-austin"
        />
        <meta
          property="og:title"
          content="SEO Services in Austin, Texas | MSK Editors"
        />
        <meta
          property="og:description"
          content="Professional SEO services in Austin, Texas to boost local visibility, organic traffic, and conversions."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.mskeditors.com/seo-services-austin"
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1200/seo1_qxm4jp.jpg"
        />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Search Engine Optimization-SEO"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/seo_ysnghl.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/seo_ysnghl.mp4"
      />
      <LeftTextTemp
        head1="SEO"
        head2="Optimization"
        para="We provide complete SEO services to help businesses rank higher on Google and get consistent organic traffic. Our SEO strategy focuses on visibility, authority, and results that bring real customers to your website."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/seo1_qxm4jp.jpg"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/seo2_ukrkmj.jpg"
        post1text="On-Page & Technical SEO"
        post1para="Our SEO includes proper website structure, fast loading speed, mobile optimization, and clean code. We optimize pages, headings, content, and technical elements to ensure search engines can crawl and rank your site effectively."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/seo3_ziqf73.jpg"
        post2text="Long Term Growth"
        post2para="SEO is not a one-time task—we build long-term growth systems. Our approach helps your website gain stable rankings, continuous traffic, and steady leads without relying only on paid ads."
      />
      <LeftTextTemp
        head1="Local"
        head2="SEO"
        para="We optimize your business for local searches so customers can easily find you. From Google Business Profile optimization to local keywords and location-based pages, we help you dominate local search results."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/seo4_mkjwjj.jpg"
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
