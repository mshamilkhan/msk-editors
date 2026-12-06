import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { locations } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./Locations.module.css";

/** "Local focus, global reach": where MSK Editors works. */
export default function Locations() {
  return (
    <section className={shared.section}>
      <SectionHeading eyebrow="Where we work" title="Local focus, global reach" />
      <div className={styles.grid}>
        {locations.map((loc) => {
          const body = (
            <>
              <div className={styles.frame}>
                <img className={styles.image} src={loc.image} alt={loc.city} loading="lazy" />
              </div>
              <div className={styles.info}>
                <h3 className={styles.city}>
                  <MapPin className={styles.pin} aria-hidden="true" />
                  {loc.city}
                </h3>
                <p className={styles.region}>{loc.region}</p>
                <p className={styles.text}>{loc.text}</p>
              </div>
            </>
          );
          return loc.to ? (
            <Link key={loc.city} to={loc.to} className={`${shared.card} ${styles.card} ${styles.link}`} data-reveal>
              {body}
            </Link>
          ) : (
            <div key={loc.city} className={`${shared.card} ${styles.card}`} data-reveal>
              {body}
            </div>
          );
        })}
      </div>
    </section>
  );
}
