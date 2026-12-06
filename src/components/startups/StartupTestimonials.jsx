import { Quote } from "lucide-react";
import SectionHeading from "../landing/SectionHeading";
import { testimonials } from "../../data/startups";
import shared from "../landing/shared.module.css";
import styles from "./StartupTestimonials.module.css";

const initials = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/** What clients say. Hidden until testimonials are added in src/data/startups.js. */
export default function StartupTestimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className={shared.section}>
      <SectionHeading eyebrow="Testimonials" title="What founders say about working with us" />
      <div className={styles.grid}>
        {testimonials.map((t) => (
          <figure key={t.name} className={`${shared.card} ${styles.card}`} data-reveal>
            <Quote className={styles.mark} aria-hidden="true" />
            <blockquote className={styles.quote}>{t.quote}</blockquote>
            <figcaption className={styles.person}>
              {t.photo ? (
                <img className={styles.photo} src={t.photo} alt={t.name} width="48" height="48" loading="lazy" />
              ) : (
                <span className={styles.photo} aria-hidden="true">
                  {initials(t.name)}
                </span>
              )}
              <span>
                <span className={styles.name}>{t.name}</span>
                <span className={styles.role}>{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
