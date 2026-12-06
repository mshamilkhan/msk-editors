import { BadgeDollarSign, CalendarCheck, Check, Wallet, X, Zap } from "lucide-react";
import SectionHeading from "../landing/SectionHeading";
import { promise } from "../../data/startups";
import shared from "../landing/shared.module.css";
import styles from "./StartupPromise.module.css";

const ICONS = { fee: BadgeDollarSign, speed: Zap, contract: CalendarCheck, price: Wallet };

/** The startup problem: what typical agencies do vs what MSK does instead. */
export default function StartupPromise() {
  return (
    <section className={shared.section}>
      <SectionHeading eyebrow={promise.eyebrow} title={promise.title} subtitle={promise.text} />
      <div className={styles.grid}>
        {promise.items.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <article key={item.title} className={`${shared.card} ${styles.card}`} data-reveal>
              <span className={styles.icon}>
                <Icon aria-hidden="true" />
              </span>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={`${styles.line} ${styles.them}`}>
                <X aria-hidden="true" />
                <span>{item.them}</span>
              </p>
              <p className={`${styles.line} ${styles.us}`}>
                <Check aria-hidden="true" />
                <span>{item.us}</span>
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
