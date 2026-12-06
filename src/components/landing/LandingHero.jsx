import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import PillButton from "./PillButton";
import { hero } from "../../data/landing";
import styles from "./LandingHero.module.css";

export default function LandingHero() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-hero]", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.hero} ref={ref}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <p className={styles.eyebrow} data-hero>
          {hero.eyebrow}
        </p>
        <h1 className={styles.title} data-hero>
          {hero.titleStart} <span>{hero.titleHighlight}</span>
        </h1>
        <p className={styles.text} data-hero>
          {hero.text}
        </p>
        <div className={styles.actions} data-hero>
          <PillButton to="/booknow">Book a Free Call</PillButton>
          <PillButton to="/pricing" variant="ghost">
            See Pricing
          </PillButton>
        </div>
      </div>
    </section>
  );
}
