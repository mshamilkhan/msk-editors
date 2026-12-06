import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /google-business-profile-austin
export default function GoogleBusinessProfileAustin() {
  return (
    <>
      <Helmet>
        <title>
          Google Business Profile Optimization in Austin, Texas | MSK Editors
        </title>
        <meta
          name="description"
          content="MSK Editors provides professional Google Business Profile Optimization services in Austin, Texas. Boost your local visibility, map rankings, and customer engagement with our expert GBPO strategies."
        />
        <meta
          name="keywords"
          content="Google Business Profile Austin, Google Business Optimization Texas, local SEO Austin, Google Maps SEO Austin, GBPO services Austin"
        />
        <link
          rel="canonical"
          href="https://mskeditors.com/google-business-profile-austin"
        />
        <meta
          property="og:title"
          content="Google Business Profile Optimization in Austin, Texas | MSK Editors"
        />
        <meta
          property="og:description"
          content="Boost local visibility and customer engagement in Austin, Texas with our Google Business Profile Optimization (GBPO) services."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.mskeditors.com/google-business-profile-austin"
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1200/gbp1_ag0i7i.jpg"
        />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Google Business Profile Optimization in Austin, Texas"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/gbp_mljjxq.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/gbp_mljjxq.mp4"
        preload="none"
      />
      <LeftTextTemp
        head1="Google Business"
        head2="Optimization"
        para={`Your Google Business Profile is often the first impression potential customers have of your Austin business. At MSK Editors, we optimize every detail of your profile to increase visibility, trust, and customer actions. 
        A fully optimized profile helps you get more calls, direction requests, and inquiries without spending on ads. By focusing on Austin-specific keywords, accurate business categories, and engaging descriptions, we make sure your profile stands out in local searches, helping your business capture high-intent traffic from the area.`}
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/gbp1_ag0i7i.jpg"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/gbp2_kzkwvz.jpg"
        post1text="Dominate Local Search & Map"
        post1para="We position your Austin business to appear exactly where buyers are searching—on Google Search and Maps. By optimizing keywords, services, categories, and location signals, we help your business rise above competitors and capture local high-intent traffic. Our strategies make sure your profile shows up for customers looking for your services in Austin."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/gbp3_qryxhp.jpg"
        post2text="First Page Ranking"
        post2para="People trust reviews more than ads. We help you generate, manage, and respond to reviews in a way that builds authority and confidence. Strong reviews not only improve your Google rankings but also push Austin customers to choose your business over competitors. We ensure that your business profile consistently ranks on the first page of Google Maps and local searches."
      />
      <LeftTextTemp
        head1="Growth"
        head2="Trigger"
        para={`An active Google Business Profile ranks better. We keep your Austin profile fresh with regular posts, updates, images, and insights that signal relevance to Google. Every update is tracked and optimized to increase visibility, clicks, calls, and real customer actions. 
        With our local SEO strategies and GBPO services, your business stays competitive in Austin’s growing market, helping you attract more leads, improve customer engagement, and convert searchers into loyal customers.`}
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/gbp4_pyrykc.jpg"
      />
      <LeftTextTemp
        head1="Local"
        head2="Authority"
        para={`MSK Editors ensures your Austin business gains local authority and trust through consistent Google Business Profile optimization. From adding accurate business hours, categories, services, and photos to responding to customer reviews professionally, we make your profile a magnet for local clients. 
        Our approach also includes posting updates about special offers, events, and promotions relevant to Austin audiences. By combining local SEO best practices with optimized content and engaging visuals, we ensure your business appears at the top when potential customers search for services like yours in Austin, Texas. This results in more calls, visits, and conversions for your business.`}
        image=""
      />
      <Faq headingAs="h1" />
      <BookNowForm />
      <Footer />
    </>
  );
}
