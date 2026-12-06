import { ArrowRight } from "lucide-react";
import SectionHeading from "../landing/SectionHeading";
import { results, AUDIT_URL } from "../../data/startups";
import shared from "../landing/shared.module.css";
import styles from "./StartupResults.module.css";

function Logo({ client }) {
  return client.logo ? (
    <span className={styles.logo}>
      <img className={styles.logoImage} src={client.logo} alt={`${client.name} logo`} width="40" height="40" loading="lazy" />
    </span>
  ) : (
    <span className={`${styles.logo} ${styles.monogram}`} aria-hidden="true">
      {client.monogram}
    </span>
  );
}

/** Grid of client outcomes: the headline number first, then what it meant. */
export default function StartupResults() {
  return (
    <section id="results" className={shared.section}>
      <SectionHeading
        eyebrow="Results, not reports"
        title="What we've delivered for our clients"
        subtitle="From SaaS startups to global brands, here's what our growth work has achieved."
      />
      <div className={styles.grid}>
        {results.map((client) => (
          <article key={client.name} className={`${shared.card} ${styles.card}`} data-reveal>
            <div className={styles.head}>
              <Logo client={client} />
              <div>
                <h3 className={styles.name}>{client.name}</h3>
                <p className={styles.category}>{client.category}</p>
              </div>
            </div>
            <p className={styles.metric}>
              {client.metric}
              <span>{client.metricLabel}</span>
            </p>
            <p className={styles.outcome}>{client.outcome}</p>
          </article>
        ))}
        <a href={AUDIT_URL} className={`${styles.card} ${styles.next}`} data-reveal>
          <span className={styles.nextEyebrow}>Your startup next?</span>
          <span className={styles.nextTitle}>Let's build your growth story</span>
          <ArrowRight className={styles.nextArrow} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
