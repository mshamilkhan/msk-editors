import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./TCDText.module.css";

gsap.registerPlugin(ScrollTrigger);

const lines = ["MSK Editors Will", "Help You", "To Make", "Your Business", "A Brand"];

/** Big outlined headline whose lines fill in with white as you scroll. */
export default function TCDText() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    gsap.utils.toArray(`.${styles.line}`).forEach((line) => {
      gsap.fromTo(
        line,
        { backgroundSize: "0% 100%" },
        {
          backgroundSize: "100% 100%",
          ease: "none",
          scrollTrigger: { trigger: line, start: "top 85%", end: "top 40%", scrub: 2 },
        },
      );
    });
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.textmain}>
      <h1 className={styles.heading}>
        {lines.map((text) => (
          <span key={text} className={styles.line}>
            {text}
          </span>
        ))}
      </h1>
    </div>
  );
}
