import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./GsapService.module.css";

gsap.registerPlugin(ScrollTrigger);

/** Full-screen service panels: giant title text with an image rising over it. */
export default function GsapService() {
  useLayoutEffect(() => {
    gsap.utils.toArray(".subservice").forEach((panel) => {
      const title = panel.querySelector("h1");
      const image = panel.querySelector("img");

      gsap.fromTo(
        title,
        { opacity: 0, x: 500 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 80%",
            end: "bottom 50%",
            scrub: 3,
            toggleActions: "play reverse play reverse",
          },
        },
      );

      gsap.fromTo(
        image,
        { opacity: 0.2, y: 100, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 85%",
            end: "bottom 70%",
            toggleActions: "play reverse play reverse",
            markers: false,
          },
        },
      );
    });
  }, []);

  return (
    <div className={styles.mainservicebox}>
      <div className={`${styles.subservice} subservice`}>
        <h1 className={styles.outline}>Social Media Design</h1>
        <img
          src="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/f_webp,q_auto,w_800/lick_wvbs9k.png"
          alt=""
        />
      </div>
      <div id={styles.webdev} className={`${styles.subservice} subservice`}>
        <h1>Website Development</h1>
        <img
          src="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/keyboard_iinqno.png"
          alt=""
        />
      </div>
      <div className={`${styles.subservice} subservice`}>
        <h1>Video Editing</h1>
        <img
          src="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/video_fyq20c.gif"
          alt=""
        />
      </div>
      <div className={`${styles.subservice} subservice`}>
        <h1>Content Writing</h1>
        <img
          src="https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/writing_xflnug.png"
          alt=""
        />
      </div>
    </div>
  );
}
