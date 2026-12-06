import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { AUDIT_URL, STARTER_PRICE } from "../../data/startups";
import styles from "./StickyCta.module.css";

/**
 * Small "book a call" bar fixed to the bottom of the screen.
 * Appears once the hero has scrolled away and hides again at the final call to action.
 */
export default function StickyCta({ heroRef, ctaRef }) {
  const [heroVisible, setHeroVisible] = useState(true);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const watch = (ref, setter) => {
      if (!ref.current) return null;
      const observer = new IntersectionObserver(([entry]) => setter(entry.isIntersecting));
      observer.observe(ref.current);
      return observer;
    };
    const observers = [watch(heroRef, setHeroVisible), watch(ctaRef, setCtaVisible)];
    return () => observers.forEach((o) => o && o.disconnect());
  }, [heroRef, ctaRef]);

  const show = !heroVisible && !ctaVisible;

  return (
    <div className={`${styles.bar} ${show ? styles.show : ""}`} aria-hidden={!show}>
      <p className={styles.text}>
        <span className={styles.long}>Growth plans from </span>
        <span className={styles.short}>From </span>
        <strong>${STARTER_PRICE}/mo</strong> · $0 onboarding
      </p>
      <a className={styles.button} href={AUDIT_URL} tabIndex={show ? 0 : -1}>
        Book a Free Call
        <ChevronRight aria-hidden="true" />
      </a>
    </div>
  );
}
