import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import faqs from "../../data/faqs";
import styles from "./Faq.module.css";

const FaqItem = ({ item, index, activeIndex, toggleQuestion }) => {
  const isOpen = activeIndex === index;
  return (
    <div className={styles.item}>
      <button
        className={styles.questionButton}
        onClick={() => toggleQuestion(index)}
        aria-expanded={isOpen}
        aria-controls={`answer-${index}`}
      >
        <span className={styles.questionText}>{item.q}</span>
        <div className={styles.iconWrapper}>
          {isOpen ? <Minus className={styles.icon} /> : <Plus className={styles.icon} />}
        </div>
      </button>
      <div
        id={`answer-${index}`}
        className={`${styles.answerContent} ${isOpen ? styles.open : ""}`}
      >
        <p className={styles.answerText}>{item.a}</p>
      </div>
    </div>
  );
};

/**
 * FAQ accordion.
 * The home, booking and pricing pages use an <h2> title; service pages pass headingAs="h1".
 */
const Faq = ({ headingAs: Heading = "h2" }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleQuestion = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        <div className={styles.titleSection}>
          <Heading className={styles.title}>FAQ</Heading>
        </div>
        <div className={styles.accordionList}>
          {faqs.map((item, index) => (
            <FaqItem
              key={index}
              item={item}
              index={index}
              activeIndex={activeIndex}
              toggleQuestion={toggleQuestion}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Faq;
