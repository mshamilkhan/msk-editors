import SectionHeading from "../landing/SectionHeading";
import { roadmap } from "../../data/startups";
import shared from "../landing/shared.module.css";
import styles from "./StartupRoadmap.module.css";

/** The 12-month path from launch to profitability, as a timeline. */
export default function StartupRoadmap() {
  return (
    <section className={shared.section}>
      <SectionHeading
        eyebrow="Your first 12 months"
        title="The roadmap from launch to profit"
        subtitle="A clear plan with a goal for every stage, so you always know what we're working on and why."
      />
      <ol className={styles.timeline}>
        {roadmap.map((step, i) => (
          <li key={step.period} className={styles.step} data-reveal>
            <span className={styles.dot} aria-hidden="true">
              {i + 1}
            </span>
            <div className={`${shared.card} ${styles.card}`}>
              <p className={styles.period}>{step.period}</p>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
