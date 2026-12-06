import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

const BOOK_AUDIT_URL =
  "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2k_wxWfT7nj189eZ6vCPupRai_cpeAhgyle_8WaMKJ7guLxoizv8kJ1MWmqWvVodmPUTpOl4Vb";

const BLOGS_URL = "https://mskeditors.com/blogs";

const HamburgerIcon = ({ open }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4 6H20"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      className={styles.hamburgerLine}
      style={{
        transform: open ? "rotate(45deg) translate(5px, 5px)" : "none",
        transformOrigin: "center",
        transition: "transform 0.3s ease",
      }}
    />
    <path
      d="M4 12H20"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      className={styles.hamburgerLine}
      style={{ opacity: open ? 0 : 1, transition: "opacity 0.2s ease" }}
    />
    <path
      d="M4 18H20"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      className={styles.hamburgerLine}
      style={{
        transform: open ? "rotate(-45deg) translate(5px, -5px)" : "none",
        transformOrigin: "center",
        transition: "transform 0.3s ease",
      }}
    />
  </svg>
);

const ChevronIcon = () => (
  <svg className={styles.chevron} viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
      clipRule="evenodd"
    />
  </svg>
);

const serviceLinks = [
  { label: "Marketing for Startups", to: "/startups" },
  { label: "Website Development", to: "/websitedevelopment" },
  { label: "Social Media Designs", to: "/socialmediadesign" },
  { label: "Video and Reel Editing", to: "/videoedit" },
  { label: "Social Media Income ", to: "/social-media-income" },
  { label: "Business Leads", to: "/businesslead" },
  { label: "Content Writing", to: "/contentwriting" },
  { label: "SEO", to: "/seo" },
  { label: "Google Profile Management", to: "/google-business-profile-optimization" },
  { label: "Marketing Ads Campaigns", to: "/paid-ads-marketing" },
  { label: "Business Automation & AI Agents", to: "/business-automation-ai-agents" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleServices = () => setIsServicesOpen(!isServicesOpen);

  const NavLinks = ({ mobile = false }) => (
    <div
      className={`${styles.navLinks} ${mobile ? styles.navLinksMobile : styles.navLinksDesktop}`}
    >
      <Link className={styles.navLinkItem} to="/">
        Home
      </Link>
      <Link className={styles.navLinkItem} to="/pricing">
        Pricing
      </Link>
      <Link className={styles.navLinkItem} to="/white-label-marketing">
        White Label Marketing
      </Link>
      <div className={styles.servicesContainer}>
        <button
          onClick={mobile ? toggleServices : undefined}
          className={styles.navLinkItem}
        >
          Services
          <span
            className={`${styles.chevronWrapper} ${isServicesOpen && mobile ? styles.chevronOpen : ""}`}
          >
            <ChevronIcon />
          </span>
        </button>
        <div
          className={`${styles.servicesDropdown} ${isServicesOpen && mobile ? styles.servicesDropdownMobileActive : ""}`}
        >
          {serviceLinks.map((link) => (
            <Link key={link.to} to={link.to} className={styles.dropdownLink}>
              {link.label}
            </Link>
          ))}
          <a
            href={BOOK_AUDIT_URL}
            className={styles.dropdownLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Free Business and Profile Audits
          </a>
          <Link to="/booknow" className={styles.dropdownLink}>
            Book 1:1 Consultation
          </Link>
        </div>
      </div>
      <a className={styles.navLinkItem} href={BLOGS_URL}>
        Blogs
      </a>
    </div>
  );

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logoContainer}>
          <Link className={styles.logo} to="/">
            <img
              src="/img/logo.webp"
              alt="MSK Editors Logo"
              className={styles.logoImg}
              width="192"
              height="64"
              fetchPriority="high"
            />
          </Link>
        </div>

        <div className={styles.desktopNav}>
          <NavLinks />
          <Link to="/booknow" className={styles.bookNowButton}>
            Book Now
          </Link>
        </div>

        <div className={styles.mobileMenuButtonContainer}>
          <button
            onClick={toggleMobileMenu}
            className={styles.mobileMenuButton}
            aria-controls="mobile-menu"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <HamburgerIcon open={isMobileMenuOpen} />
          </button>
        </div>
      </div>

      <div
        className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuActive : ""}`}
      >
        <div className={styles.mobileMenuContent}>
          <NavLinks mobile />
          <Link to="/booknow" className={`${styles.bookNowButton} ${styles.bookNowMobile}`}>
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
