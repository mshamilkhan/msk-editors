import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /seo-services-austin
export default function SeoAustin() {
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
        title="Search Engine Optimization (SEO) in Austin, Texas"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/seo_ysnghl.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/seo_ysnghl.mp4"
      />
      <LeftTextTemp
        head1="SEO"
        head2="Optimization"
        para={`At MSK Editors, we provide complete SEO services to help Austin businesses rank higher on Google and gain consistent organic traffic. Our SEO strategies focus on visibility, authority, and measurable results. 
        From optimizing website structure, content, and technical elements to building local authority, we make sure your business gets noticed by the right audience in Austin. Our approach helps you attract, engage, and convert customers searching for your products or services in the local market.`}
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/seo1_qxm4jp.jpg"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/seo2_ukrkmj.jpg"
        post1text="On-Page & Technical SEO"
        post1para="Our SEO services include proper website structure, fast loading speed, mobile optimization, and clean code. We optimize pages, headings, and content for search engines while ensuring a smooth user experience. Technical SEO fixes, schema markup, and internal linking help your Austin website rank effectively on Google."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/seo3_ziqf73.jpg"
        post2text="Long-Term Growth"
        post2para="SEO is not a one-time task. We implement long-term growth strategies that help your website gain stable rankings, continuous traffic, and steady leads without relying solely on paid ads. Our data-driven approach ensures Austin businesses achieve sustainable online growth."
      />
      <LeftTextTemp
        head1="Local"
        head2="SEO"
        para="We specialize in local SEO for Austin businesses. From optimizing Google Business Profiles to local keywords and location-based pages, we make it easy for customers to find your business online. Our strategies help you dominate local search results, attract more calls, direction requests, and website visits from potential customers in Austin, Texas."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/seo4_mkjwjj.jpg"
      />
      <LeftTextTemp
        head1="Austin"
        head2="Visibility"
        para={`MSK Editors ensures your business stands out in Austin’s competitive online market. By combining local SEO, high-quality content, and technical optimization, we improve your visibility across search engines. Our team monitors keyword rankings, competitor strategies, and search trends in Austin to continuously optimize your website. 
        We also optimize for mobile search, user experience, and accessibility, ensuring that your website not only ranks higher but also converts visitors into loyal customers. With our comprehensive SEO approach, your Austin business gains authority, trust, and sustainable growth online.`}
        image=""
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
