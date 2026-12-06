import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./PostShowcase.module.css";

gsap.registerPlugin(ScrollTrigger);

/** Two side-by-side image cards with a text overlay. */
const PostShowcase = ({ post1img, post2img, post1text, post2text, post1para, post2para }) => {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
      tl.fromTo(
        `.${styles.imageBox} img`,
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4, ease: "power3.out", stagger: 0.15 },
      );
      tl.fromTo(
        `.${styles.overlay}`,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.2 },
        "-=0.8",
      );
      tl.fromTo(
        `.${styles.overlay} h2, .${styles.overlay} p`,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.1 },
        "-=0.6",
      );
    }, wrapperRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <div className={styles.imageBox}>
        <img src={post1img} alt="Post 1" />
        <div className={styles.overlay}>
          <h2>{post1text}</h2>
          <p>{post1para}</p>
        </div>
      </div>
      <div className={styles.imageBox}>
        <img src={post2img} alt="Post 2" />
        <div className={styles.overlay}>
          <h2>{post2text}</h2>
          <p>{post2para}</p>
        </div>
      </div>
    </div>
  );
};

export default PostShowcase;
