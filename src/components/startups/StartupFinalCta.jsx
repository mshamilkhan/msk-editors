import { Check, MessageCircle } from "lucide-react";
import PillButton from "../landing/PillButton";
import { contact } from "../../data/landing";
import { AUDIT_URL, STARTER_PRICE } from "../../data/startups";
import shared from "../landing/shared.module.css";
import styles from "./StartupFinalCta.module.css";

const WHATSAPP_URL = `https://wa.me/${contact.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
  "Hi MSK Editors, I'm interested in the startup growth plan.",
)}`;

const points = [
  "Free growth call with our team",
  "A clear plan for your first 90 days",
  "$0 onboarding fee",
  "Month-to-month, cancel anytime",
];

/** Closing call to action: the strongest ask on the page. */
export default function StartupFinalCta({ ctaRef }) {
  return (
    <section className={styles.wrap} ref={ctaRef}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner} data-reveal>
        <p className={shared.eyebrow}>Ready to grow?</p>
        <h2 className={styles.title}>
          Your 12-month growth plan <span>starts with one call</span>
        </h2>
        <p className={styles.text}>
          Tell us where your startup is today. We'll show you exactly how we'd get you to profit, what it would cost
          from ${STARTER_PRICE}/month, and what we'd do in your first 90 days. No pressure, no contract.
        </p>
        <ul className={styles.points}>
          {points.map((point) => (
            <li key={point}>
              <Check aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <PillButton href={AUDIT_URL}>Book My Free Growth Call</PillButton>
          <PillButton to="/booknow" variant="ghost">
            Send Us Your Details
          </PillButton>
        </div>
        <a className={styles.whatsapp} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          <MessageCircle aria-hidden="true" />
          Prefer to chat? Message us on WhatsApp
        </a>
      </div>
    </section>
  );
}
