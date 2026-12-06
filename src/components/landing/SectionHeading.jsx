import styles from "./shared.module.css";

/**
 * Eyebrow + big title + optional subtitle.
 * align="center" stacks everything in the middle; align="split" puts `action` (e.g. a button) on the right.
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = "center", action, as: Tag = "h2" }) {
  const text = (
    <>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <Tag className={styles.title}>{title}</Tag>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </>
  );

  if (align === "split") {
    return (
      <div className={`${styles.heading} ${styles.split}`} data-reveal>
        <div className={styles.headingText}>{text}</div>
        {action}
      </div>
    );
  }

  return (
    <div className={`${styles.heading} ${styles.center}`} data-reveal>
      {text}
      {action}
    </div>
  );
}
