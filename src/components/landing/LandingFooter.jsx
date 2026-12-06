import { Link } from "react-router-dom";
import { Mail, Phone, AtSign } from "lucide-react";
import { BLOGS_URL, contact } from "../../data/landing";
import styles from "./LandingFooter.module.css";

export default function LandingFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <img className={styles.logo} src="/img/logo.webp" width="576" height="192" alt="MSK Editors" loading="lazy" />
          <p className={styles.tagline}>
            Make your business a Brand. Marketing, design, websites and automation for businesses that want to grow.
          </p>
          <ul className={styles.contact}>
            <li>
              <Phone aria-hidden="true" />
              <a href={`tel:${contact.phone.replace(/-/g, "")}`}>{contact.phone}</a>
            </li>
            <li>
              <Mail aria-hidden="true" />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <AtSign aria-hidden="true" />
              <span>{contact.handle}</span>
            </li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3>Company</h3>
          <Link to="/pricing">Pricing</Link>
          <Link to="/booknow">Book Now</Link>
          <Link to="/white-label-marketing">White Label Marketing</Link>
          <a href={BLOGS_URL}>Blogs</a>
          <a href="/privacy_policy/">Privacy Policy</a>
        </div>

        <div className={styles.column}>
          <h3>Services</h3>
          <Link to="/startups">Marketing for Startups</Link>
          <Link to="/websitedevelopment">Website Development</Link>
          <Link to="/socialmediadesign">Social Media Design</Link>
          <Link to="/videoedit">Video & Reels</Link>
          <Link to="/seo">SEO</Link>
          <Link to="/paid-ads-marketing">Paid Ads</Link>
          <Link to="/business-automation-ai-agents">AI Automation</Link>
        </div>
      </div>
      <div className={styles.bottom}>Copyright © {new Date().getFullYear()} MSK Editors. All Rights Reserved.</div>
    </footer>
  );
}
