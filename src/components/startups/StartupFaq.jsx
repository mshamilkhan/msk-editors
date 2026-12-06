import { ChevronDown } from "lucide-react";
import SectionHeading from "../landing/SectionHeading";
import { faqs } from "../../data/startups";
import shared from "../landing/shared.module.css";
import styles from "./StartupFaq.module.css";

/** Common founder questions, as open/close items (native <details>, no JavaScript). */
export default function StartupFaq({ items = faqs }) {
  return (
    <section className={shared.section}>
      <SectionHeading eyebrow="FAQ" title="Questions founders ask us" />
      <div className={styles.list}>
        {items.map((item) => (
          <details key={item.q} className={styles.item} data-reveal>
            <summary className={styles.question}>
              <span>{item.q}</span>
              <ChevronDown aria-hidden="true" />
            </summary>
            <p className={styles.answer}>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
