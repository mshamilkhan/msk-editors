import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { startupLocations } from "../../data/startupLocations";
import styles from "./StartupCities.module.css";

/** Main /startups page only: links to the city versions of the page. */
export default function StartupCities() {
  return (
    <section className={styles.wrap} data-reveal>
      <p className={styles.label}>We also have dedicated teams for local startups in:</p>
      <ul className={styles.list}>
        {startupLocations.map((loc) => (
          <li key={loc.slug}>
            <Link to={`/startups/${loc.slug}`}>
              <MapPin aria-hidden="true" />
              {loc.city} startups
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
