import { brandLogos } from "../../data/landing";
import styles from "./BrandsMarquee.module.css";

/** "Brands we work with": endless row of client logos. */
export default function BrandsMarquee() {
  const loop = [...brandLogos, ...brandLogos];
  return (
    <section className={styles.wrap}>
      <h2 className={styles.label} data-reveal>
        Brands we work with
      </h2>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {loop.map((src, i) => (
            <div key={i} className={styles.logo} aria-hidden={i >= brandLogos.length}>
              <img className={styles.image} src={src} alt={i < brandLogos.length ? "Client logo" : ""} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
