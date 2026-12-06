import { Link } from "react-router-dom";
import SectionHeading from "./SectionHeading";
import PillButton from "./PillButton";
import { portfolio } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./Portfolio.module.css";

/** "Services that deliver": image grid linking to each service page. */
export default function Portfolio() {
  return (
    <section className={shared.section}>
      <SectionHeading
        align="split"
        eyebrow="Our work"
        title="Services that deliver"
        action={<PillButton to="/pricing">View Plans</PillButton>}
      />
      <div className={styles.grid}>
        {portfolio.map((item) => (
          <Link key={item.title} to={item.to} className={styles.item} data-reveal>
            <div className={styles.frame}>
              <img className={styles.image} src={item.image} alt={item.title} loading="lazy" />
            </div>
            <h3 className={styles.title}>{item.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
