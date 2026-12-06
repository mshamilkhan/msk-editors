import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { bentoServices } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./ServicesBento.module.css";

/** "We build and scale brands": bento grid of service cards. */
export default function ServicesBento() {
  return (
    <section className={shared.section}>
      <SectionHeading
        eyebrow="What we do"
        title="We build and scale brands"
        subtitle="Design, content, websites, ads and automation, the complete marketing ecosystem your business needs to grow."
      />
      <div className={styles.grid}>
        {bentoServices.map((service) => (
          <Link
            key={service.title}
            to={service.to}
            className={`${shared.card} ${styles.card} ${styles[service.size]}`}
            data-reveal
          >
            <div className={styles.text}>
              <h3 className={styles.title}>
                {service.title}
                <ArrowUpRight className={styles.arrow} aria-hidden="true" />
              </h3>
              <p className={styles.desc}>{service.text}</p>
            </div>
            <div className={styles.media}>
              <img className={styles.image} src={service.image} alt={service.title} loading="lazy" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
