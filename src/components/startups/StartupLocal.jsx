import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import SectionHeading from "../landing/SectionHeading";
import shared from "../landing/shared.module.css";
import styles from "./StartupLocal.module.css";

/** City pages only: why local startups work with us, plus links to local service pages. */
export default function StartupLocal({ location }) {
  const { local } = location;
  return (
    <section className={shared.section}>
      <SectionHeading eyebrow={local.eyebrow} title={local.title} subtitle={local.text} />
      <div className={styles.grid}>
        {local.points.map((point) => (
          <article key={point.title} className={`${shared.card} ${styles.card}`} data-reveal>
            <MapPin className={styles.pin} aria-hidden="true" />
            <h3 className={styles.title}>{point.title}</h3>
            <p className={styles.text}>{point.text}</p>
          </article>
        ))}
      </div>
      {local.links.length > 0 && (
        <div className={styles.links} data-reveal>
          <p className={styles.linksLabel}>More for {location.city} businesses:</p>
          <ul>
            {local.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>
                  {link.label}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
