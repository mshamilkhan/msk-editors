import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

// The home page is part of the main file so it shows as fast as possible.
import Landing from "./pages/Landing";
import ScrollToTop from "./components/ScrollToTop";
import { startupLocations } from "./data/startupLocations";

// Every other page is downloaded only when someone opens it,
// so visitors to the home page don't download code for 23 pages they haven't visited.
const BookNow = lazy(() => import("./pages/BookNow"));
const Startups = lazy(() => import("./pages/Startups"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const SocialMediaDesign = lazy(() => import("./pages/SocialMediaDesign"));
const VideoEdit = lazy(() => import("./pages/VideoEdit"));
const WebsiteDevelopment = lazy(() => import("./pages/WebsiteDevelopment"));
const WebDevelopmentTexas = lazy(() => import("./pages/WebDevelopmentTexas"));
const BusinessLead = lazy(() => import("./pages/BusinessLead"));
const ContentWriting = lazy(() => import("./pages/ContentWriting"));
const Seo = lazy(() => import("./pages/Seo"));
const GoogleBusinessProfile = lazy(() => import("./pages/GoogleBusinessProfile"));
const PaidAdsMarketing = lazy(() => import("./pages/PaidAdsMarketing"));
const BusinessAutomation = lazy(() => import("./pages/BusinessAutomation"));
const SocialMediaIncome = lazy(() => import("./pages/SocialMediaIncome"));
const WhiteLabelMarketing = lazy(() => import("./pages/WhiteLabelMarketing"));
const AustinGoogleAds = lazy(() => import("./pages/AustinGoogleAds"));
const BusinessAutomationAustin = lazy(() => import("./pages/BusinessAutomationAustin"));
const BusinessLeadAustin = lazy(() => import("./pages/BusinessLeadAustin"));
const ContentWritingAustin = lazy(() => import("./pages/ContentWritingAustin"));
const GoogleBusinessProfileAustin = lazy(() => import("./pages/GoogleBusinessProfileAustin"));
const SeoAustin = lazy(() => import("./pages/SeoAustin"));
const SocialMediaIncomeAustin = lazy(() => import("./pages/SocialMediaIncomeAustin"));
const SocialMediaDesignAustin = lazy(() => import("./pages/SocialMediaDesignAustin"));
const VideoReelsAustin = lazy(() => import("./pages/VideoReelsAustin"));

/**
 * All the pages. Used by the browser (App below) and by the build step that saves every
 * page as ready-made HTML for Google (src/entry-server.jsx).
 */
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      {/* Plain dark screen for the split second while a page's code downloads */}
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#011921" }} />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/booknow" element={<BookNow />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/startups" element={<Startups />} />
          {/* One page per city in src/data/startupLocations.js, e.g. /startups/austin */}
          {startupLocations.map((loc) => (
            <Route key={loc.slug} path={`/startups/${loc.slug}`} element={<Startups key={loc.slug} location={loc} />} />
          ))}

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
      </Suspense>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
