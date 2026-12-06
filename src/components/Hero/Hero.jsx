import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import styles from "./Hero.module.css";

const HERO_IMAGE =
  "https://res.cloudinary.com/doxjoisef/image/upload/f_webp,q_auto,w_800/gorilla_m2uy6l.png";

export default function Hero() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const imageRef = useRef(null);

  // Intro animation: headline lines rise in, then the image slides in
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out", duration: 1 } })
        .from(line1Ref.current, { y: 80, opacity: 0 })
        .from(line2Ref.current, { y: 80, opacity: 0 }, "-=0.6")
        .from(line3Ref.current, { y: 80, opacity: 0 }, "-=0.6")
        .from(imageRef.current, { x: 120, opacity: 0, scale: 1.1 }, "-=0.4");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.hero_text}>
      <div className={styles.text_cont}>
        <h1 ref={line1Ref} className={styles.hero_heading}>
          MAKE <span className={styles.highlight_primary}>YOUR</span>
        </h1>
        <h1 ref={line2Ref} className={styles.hero_heading_2}>
          <span className={styles.highlight_secondary}>BUSINESS</span> A
        </h1>
        <h1 ref={line3Ref} className={styles.hero_heading_3}>
          BRAND
        </h1>
        <div className={styles.btnbox}>
          <button onClick={() => navigate("/booknow")}>Contact Now</button>
        </div>
      </div>
      <div className={styles.hero_image}>
        <img
          ref={imageRef}
          className={styles.image}
          src={HERO_IMAGE}
          alt="Hero"
          width="800"
          height="600"
          loading="eager"
          decoding="async"
        />
      </div>
    </section>
  );
}
