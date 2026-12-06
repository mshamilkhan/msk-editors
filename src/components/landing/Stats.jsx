import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "./SectionHeading";
import PillButton from "./PillButton";
import { stats } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./Stats.module.css";

gsap.registerPlugin(ScrollTrigger);

/** "Our numbers speak for themselves": counters that count up when scrolled into view. */
export default function Stats() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(counter.value);
          },
        });
      });
    }, ref);
    return () => ctx.revert();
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
