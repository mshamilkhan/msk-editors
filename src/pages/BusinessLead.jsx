import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /businesslead
export default function BusinessLead() {
  return (
    <>
      <Helmet>
        <title>B2B Lead Generation Services | MSK Editors</title>
        <meta name="description" content="High-quality business lead generation that fills your pipeline. MSK Editors builds targeted outreach and funnels that turn prospects into customers." />
        <link rel="canonical" href="https://mskeditors.com/businesslead" />
        <meta property="og:title" content="B2B Lead Generation Services | MSK Editors" />
        <meta property="og:description" content="High-quality business lead generation that fills your pipeline. MSK Editors builds targeted outreach and funnels that turn prospects into customers." />
        <meta property="og:url" content="https://mskeditors.com/businesslead" />
        <meta
          name="keywords"
          content="business lead generation Austin, Austin business leads, lead generation Texas, B2B leads Austin, sales leads Austin TX, high quality business leads Texas, local lead generation Austin"
        />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Business Leads"
        poster="https://res.cloudinary.com/doxjoisef/video/upload/f_auto,q_auto,w_1200/businesshero_u371w3.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/businesshero_u371w3.mp4"
      />
      <LeftTextTemp
        head1="Business"
        head2="Lead"
        para="At MSK Editors, we help businesses in Texas generate consistent and high-quality leads that turn into real customers. Our strategies focus on attracting people who are already searching for your services, not random traffic. This ensures better conversions and steady business growth."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/bus1_o0e9mr.jpg"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/bus2_lyvoyl.jpg"
        post1text="Conversion-Focused"
        post1para="We build complete lead systems that guide users from first click to final action. From landing pages to forms and follow-ups, every step is designed to increase inquiries, bookings, and sales."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/bus3_ayd6n1.jpg"
        post2text="Sales Business Growth"
        post2para="Our lead generation solutions are built to scale as your business grows. Whether you want more local inquiries or long-term growth, we create systems that deliver predictable and measurable results."
      />
      <LeftTextTemp
        head1="Lead"
        head2="Acquisition"
        para="We target the right audience using data-driven marketing, optimized content, and smart targeting. Every lead is filtered to match your business goals, helping you save time and close more deals with serious prospects."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/bus4_frecen.jpg"
      />
      <Faq />
      <BookNowForm />
      <Footer />
    </>
  );
}
