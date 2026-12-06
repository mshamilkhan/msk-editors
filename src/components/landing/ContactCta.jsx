import PillButton from "./PillButton";
import { AUDIT_URL } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./ContactCta.module.css";

/** Final call to action with a soft spotlight. */
export default function ContactCta() {
  return (
    <section className={styles.wrap}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner} data-reveal>
        <p className={shared.eyebrow}>Contact us</p>
        <h2 className={shared.title}>Book an intro call below</h2>
        <p className={shared.subtitle}>
          Tell us about your business and we'll show you exactly how to turn it into a brand.
        </p>
        <div className={styles.actions}>
          <PillButton to="/booknow">Book a Call</PillButton>
          <PillButton href={AUDIT_URL} variant="ghost">
            Free Business Audit
          </PillButton>
        </div>
      </div>
    </section>
  );
}
