import { BrowserRouter, Route, Routes } from "react-router-dom";

import Landing from "./pages/Landing";
import BookNow from "./pages/BookNow";
import PricingPage from "./pages/PricingPage";
import SocialMediaDesign from "./pages/SocialMediaDesign";
import VideoEdit from "./pages/VideoEdit";
import WebsiteDevelopment from "./pages/WebsiteDevelopment";
import WebDevelopmentTexas from "./pages/WebDevelopmentTexas";
import BusinessLead from "./pages/BusinessLead";
import ContentWriting from "./pages/ContentWriting";
import Seo from "./pages/Seo";
import GoogleBusinessProfile from "./pages/GoogleBusinessProfile";
import PaidAdsMarketing from "./pages/PaidAdsMarketing";
import BusinessAutomation from "./pages/BusinessAutomation";
import SocialMediaIncome from "./pages/SocialMediaIncome";
import WhiteLabelMarketing from "./pages/WhiteLabelMarketing";
import AustinGoogleAds from "./pages/AustinGoogleAds";
import BusinessAutomationAustin from "./pages/BusinessAutomationAustin";
import BusinessLeadAustin from "./pages/BusinessLeadAustin";
import ContentWritingAustin from "./pages/ContentWritingAustin";
import GoogleBusinessProfileAustin from "./pages/GoogleBusinessProfileAustin";
import SeoAustin from "./pages/SeoAustin";
import SocialMediaIncomeAustin from "./pages/SocialMediaIncomeAustin";
import SocialMediaDesignAustin from "./pages/SocialMediaDesignAustin";
import VideoReelsAustin from "./pages/VideoReelsAustin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/booknow" element={<BookNow />} />
        <Route path="/pricing" element={<PricingPage />} />

        {/* Services */}
        <Route path="/socialmediadesign" element={<SocialMediaDesign />} />
        <Route path="/videoedit" element={<VideoEdit />} />
        <Route path="/websitedevelopment" element={<WebsiteDevelopment />} />
        <Route path="/web-development-web-design-in-texas" element={<WebDevelopmentTexas />} />
        <Route path="/businesslead" element={<BusinessLead />} />
        <Route path="/contentwriting" element={<ContentWriting />} />
        <Route path="/seo" element={<Seo />} />
        <Route path="/google-business-profile-optimization" element={<GoogleBusinessProfile />} />
        <Route path="/paid-ads-marketing" element={<PaidAdsMarketing />} />
        <Route path="/business-automation-ai-agents" element={<BusinessAutomation />} />
        <Route path="/social-media-income" element={<SocialMediaIncome />} />
        <Route path="/white-label-marketing" element={<WhiteLabelMarketing />} />

        {/* Austin landing pages */}
        <Route path="/austin-google-ads-agency" element={<AustinGoogleAds />} />
        <Route path="/business-process-automation-austin-ai-agents" element={<BusinessAutomationAustin />} />
        <Route path="/business-lead-generation-austin-texas" element={<BusinessLeadAustin />} />
        <Route path="/content-writing-austin" element={<ContentWritingAustin />} />
        <Route path="/google-business-profile-austin" element={<GoogleBusinessProfileAustin />} />
        <Route path="/seo-services-austin" element={<SeoAustin />} />
        <Route path="/social-media-income-austin" element={<SocialMediaIncomeAustin />} />
        <Route path="/social-media-design-austin" element={<SocialMediaDesignAustin />} />
        <Route path="/video-reels-austin" element={<VideoReelsAustin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
