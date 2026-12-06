import { SearchCheck, PenTool, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { process } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./Process.module.css";

const icons = { audit: SearchCheck, strategy: PenTool, scale: Rocket };

/** "From audit to brand": three-step process cards. */
export default function Process() {
  return (
    <section className={shared.section}>
      <SectionHeading
        eyebrow="How we work"
        title="From audit to brand"
        subtitle="We provide the full team and infrastructure to launch, manage and grow your brand online."
      />
      <div className={styles.grid}>
        {process.map((step, i) => {
          const Icon = icons[step.icon];
          return (
            <div key={step.title} className={`${shared.card} ${styles.card}`} data-reveal>
              <span className={styles.bar} aria-hidden="true" />
              <div className={styles.iconBox}>
                <Icon className={styles.icon} aria-hidden="true" />
              </div>
              <span className={styles.step}>0{i + 1}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
