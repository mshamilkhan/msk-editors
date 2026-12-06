import PillButton from "./PillButton";
import { hero } from "../../data/landing";
import styles from "./LandingHero.module.css";

/** Headline section. The fade-up entrance is pure CSS (see LandingHero.module.css). */
export default function LandingHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <p className={styles.eyebrow} data-hero>
          {hero.eyebrow}
        </p>
        <h1 className={styles.title} data-hero>
          {hero.titleStart} <span>{hero.titleHighlight}</span>
        </h1>
        <p className={styles.text} data-hero>
          {hero.text}
        </p>
        <div className={styles.actions} data-hero>
          <PillButton to="/booknow">Book a Free Call</PillButton>
          <PillButton to="/pricing" variant="ghost">
            See Pricing
          </PillButton>
        </div>
      </div>
    </section>
  );
}
