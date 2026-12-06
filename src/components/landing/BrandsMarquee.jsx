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
          {loop.map((logo, i) => (
            <div key={i} className={styles.logo} aria-hidden={i >= brandLogos.length}>
              <img
                className={styles.image}
                src={logo.src}
                width={logo.width}
                height={logo.height}
                alt={i < brandLogos.length ? `${logo.name ?? "Client"} logo` : ""}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
