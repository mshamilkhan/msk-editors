import PillButton from "../landing/PillButton";
import { AUDIT_URL, STARTER_PRICE } from "../../data/startups";
import styles from "./StartupCtaBand.module.css";

/** Short call-to-action strip used between sections. */
export default function StartupCtaBand({ title, text }) {
  return (
    <section className={styles.wrap}>
      <div className={styles.band} data-reveal>
        <div>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
        </div>
        <div className={styles.side}>
          <PillButton href={AUDIT_URL}>Book a Free Growth Call</PillButton>
          <p className={styles.note}>
            From ${STARTER_PRICE}/month · $0 onboarding · Month-to-month
          </p>
        </div>
      </div>
    </section>
  );
}
