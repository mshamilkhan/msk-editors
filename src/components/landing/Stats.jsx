import { useEffect, useRef } from "react";
import SectionHeading from "./SectionHeading";
import PillButton from "./PillButton";
import { stats } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./Stats.module.css";

/** "Our numbers speak for themselves": counters that count up when scrolled into view. */
export default function Stats() {
  const ref = useRef(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const frames = [];

    // Counts a number from 0 up to its target (ease-out, 1.6s), like the old GSAP version.
    const countUp = (el) => {
      const target = Number(el.dataset.count);
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1600, 1);
        el.textContent = Math.round(target * (1 - (1 - t) * (1 - t)));
        if (t < 1) frames.push(requestAnimationFrame(tick));
      };
      el.textContent = "0";
      frames.push(requestAnimationFrame(tick));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          countUp(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    section.querySelectorAll("[data-count]").forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      frames.forEach(cancelAnimationFrame);
    };
  }, []);

  return (
    <section className={shared.section} ref={ref}>
      <SectionHeading
        align="split"
        eyebrow="Our numbers"
        title={
          <>
            Our numbers speak
            <br />
            for themselves
          </>
        }
        action={<PillButton to="/booknow">Work With Us</PillButton>}
      />
      <div className={styles.grid}>
        {stats.map((stat) => (
          <div key={stat.label} className={`${shared.card} ${styles.stat}`} data-reveal>
            <div className={styles.value}>
              <span data-count={stat.value}>{stat.value}</span>
              <span className={styles.suffix}>{stat.suffix}</span>
            </div>
            <p className={styles.label}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
