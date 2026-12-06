import { Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { infrastructure } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./Infrastructure.module.css";

/** Curved "horizon" glow, product showcase video and a checklist of everything MSK handles. */
export default function Infrastructure() {
  return (
    <section className={styles.wrap}>
      <div className={styles.horizon} aria-hidden="true" />
      <div className={shared.section}>
        <SectionHeading
          eyebrow={infrastructure.eyebrow}
          title={infrastructure.title}
          subtitle={infrastructure.text}
        />

        <div className={styles.showcase} data-reveal>
          <div className={styles.browserBar} aria-hidden="true">
            <span />
            <span />
            <span />
            <p>mskeditors.com</p>
          </div>
          <video
            className={styles.showcaseImage}
            src={infrastructure.video}
            poster={infrastructure.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Showcase video"
          />
        </div>

        <h3 className={styles.checklistTitle} data-reveal>
          {infrastructure.checklistTitle}
        </h3>
        <ul className={styles.checklist}>
          {infrastructure.checklist.map((item) => (
            <li key={item} className={styles.item} data-reveal>
              <Check className={styles.check} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}