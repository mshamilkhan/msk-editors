import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import PillButton from "./PillButton";
import { caseStudies } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./CaseStudies.module.css";

const initials = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/** "We build the best": recent client work. The last card invites the visitor to be next. */
export default function CaseStudies() {
  return (
    <section className={shared.section}>
      <SectionHeading
        align="split"
        eyebrow="Recent clients"
        title="We build the best"
        action={<PillButton to="/booknow">Start Your Project</PillButton>}
      />
      <div className={styles.grid}>
        {caseStudies.map((study) => (
          <article key={study.name} className={`${shared.card} ${styles.card}`} data-reveal>
            <div className={styles.top}>
              <span className={styles.monogram}>{initials(study.name)}</span>
              <div>
                <h3 className={styles.name}>{study.name}</h3>
                <p className={styles.location}>{study.location}</p>
              </div>
            </div>
            <p className={styles.text}>{study.text}</p>
            <ul className={styles.tags}>
              {study.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        ))}
        <Link to="/booknow" className={`${styles.card} ${styles.next}`} data-reveal>
          <span className={styles.nextEyebrow}>Your brand next?</span>
          <span className={styles.nextTitle}>Let's build it together</span>
          <ArrowRight className={styles.nextArrow} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
