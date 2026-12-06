import { Check } from "lucide-react";
import PillButton from "../landing/PillButton";
import { hero as defaultHero, AUDIT_URL } from "../../data/startups";
import styles from "./StartupHero.module.css";

/**
 * Headline, sub-headline, the two main buttons and the four promises.
 * `content` (optional) replaces parts of the text, e.g. for a city page.
 */
export default function StartupHero({ heroRef, content }) {
  const hero = { ...defaultHero, ...content };
  return (
    <section className={styles.hero} ref={heroRef}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <p className={styles.eyebrow} data-hero>
          {hero.eyebrow}
        </p>
        <h1 className={styles.title} data-hero>
          {hero.titleStart} <span>{hero.titleHighlight}</span> {hero.titleEnd}
        </h1>
        <p className={styles.text} data-hero>
          {hero.text}
        </p>
        <div className={styles.actions} data-hero>
          <PillButton href={AUDIT_URL}>Book a Free Growth Call</PillButton>
          <PillButton href="#results" variant="ghost">
            See Our Results
          </PillButton>
        </div>
        <ul className={styles.promises} data-hero>
          {hero.promises.map((item) => (
            <li key={item}>
              <Check aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
