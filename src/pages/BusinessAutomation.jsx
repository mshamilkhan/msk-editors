import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar/Navbar";
import VideoHero from "../components/VideoHero/VideoHero";
import LeftTextTemp from "../components/LeftTextTemp/LeftTextTemp";
import PostShowcase from "../components/PostShowcase/PostShowcase";
import Faq from "../components/Faq/Faq";
import BookNowForm from "../components/BookNowForm/BookNowForm";
import Footer from "../components/Footer/Footer";

// Route: /business-automation-ai-agents
export default function BusinessAutomation() {
  return (
    <>
      <Helmet>
        <title>Business Automation & AI Agents | MSK Editors</title>
        <meta name="description" content="Automate repetitive work with AI agents and business process automation. MSK Editors helps teams cut costs, save time and scale faster." />
        <link rel="canonical" href="https://mskeditors.com/business-automation-ai-agents" />
        <meta property="og:title" content="Business Automation & AI Agents | MSK Editors" />
        <meta property="og:description" content="Automate repetitive work with AI agents and business process automation. MSK Editors helps teams cut costs, save time and scale faster." />
        <meta property="og:url" content="https://mskeditors.com/business-automation-ai-agents" />
        <meta
          name="keywords"
          content="business process automation Austin, AI agent automation for business Austin, Austin AI automation company, intelligent automation Austin, workflow automation Austin, AI business solutions Texas"
        />
      </Helmet>
      <Navbar />
      <VideoHero
        title="Business Automation & AI Agents"
        poster="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1200/ai_xiod1w.jpg"
        src="https://res.cloudinary.com/doxjoisef/video/upload/f_mp4,q_auto,vc_h264,w_1280/ai_xiod1w.mp4"
        preload="none"
        inlineStyle={false}
      />
      <LeftTextTemp
        head1="Business"
        head2="Automation"
        para="we help businesses streamline operations and save time with smart automation solutions. From repetitive tasks to workflow management, we build systems that work 24/7, so your team can focus on growth while reducing errors and delays."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/n8n_ofzbfh.png"
      />
      <PostShowcase
        post1img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/ai2_azrgou.jpg"
        post1text="No Man Power"
        post1para="Our automation and AI solutions reduce manual work, speed up processes, and optimize resource usage. This means your business can serve more clients, process tasks faster, and achieve higher productivity without adding extra staff."
        post2img="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/ai3_rxao2g.jpg"
        post2text="Scalable Growth"
        post2para="Automation isn’t just about saving time—it’s about scaling your business. We design AI and automation systems that grow with you, adapt to new processes, and deliver consistent results, helping your business expand without bottlenecks."
      />
      <LeftTextTemp
        head1="AI"
        head2="Agents"
        para="We implement AI agents that handle customer queries, scheduling, follow-ups, and more. These intelligent systems provide instant responses, improve customer experience, and keep your business running efficiently even outside working hours."
        image="https://res.cloudinary.com/doxjoisef/image/upload/f_auto,q_auto,w_1000/ai4_elvtlf.jpg"
      />
      <Faq />
      <BookNowForm />
      <Footer />
    </>
  );
}
