import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./LeftTextTemp.module.css";

gsap.registerPlugin(ScrollTrigger);

/** Text block (two-part heading, paragraph, Book Now / Pricing buttons) with an optional image on the right. */
const LeftTextTemp = (props) => {
  const containerRef = useRef(null);
  const bookBtnRef = useRef(null);
  const pricingBtnRef = useRef(null);
  const headingRefs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
      tl.from(".text h1 span", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
      })
        .from(".para p", { opacity: 0, y: 20, duration: 0.8, ease: "power2.out" }, "-=0.4")
        .from(
          ".btnbox div",
          { opacity: 0, y: 20, duration: 0.6, ease: "power2.out", stagger: 0.1 },
          "-=0.3",
        );
      if (props.image) {
        tl.from(".imagesection", { x: 30, opacity: 0, duration: 1, ease: "power2.out" }, "-=0.6");
      }
    }, containerRef);
    return () => ctx.revert();
  }, [props.image]);

  // Hover glow on the "Book Now" button
  useEffect(() => {
    const btn = bookBtnRef.current;
    const hoverIn = (el, opts) => {
      gsap.to(el, {
        scale: 1.05,
        backgroundColor: opts.bg || "transparent",
        boxShadow: opts.shadow || "0px 0px 15px rgba(0, 168, 232, 0.4)",
        duration: 0.3,
      });
    };
    const hoverOut = (el, opts) => {
      gsap.to(el, {
        scale: 1,
        backgroundColor: opts.bg || "transparent",
        boxShadow: "none",
        duration: 0.3,
      });
    };
    const onEnter = () => hoverIn(btn, { bg: "#00a8e8" });
    const onLeave = () => hoverOut(btn, { bg: "#00a8e8" });
    btn.addEventListener("mouseenter", onEnter);
    btn.addEventListener("mouseleave", onLeave);
    return () => {
      btn.removeEventListener("mouseenter", onEnter);
      btn.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className={styles.maindiv} ref={containerRef}>
      <div className={`${styles.text} text`}>
        <div className={styles.customtxt}>
          <h2 ref={(el) => {
              headingRefs.current[0] = el;
            }}>
            <span>{props.head1}</span>
          </h2>
        </div>
        <div className={styles.mechanicstxt}>
          <h2 ref={(el) => {
              headingRefs.current[1] = el;
            }}>
            <span>{props.head2}</span>
          </h2>
        </div>
        <div className={`${styles.para} para`}>
          <p>{props.para}</p>
        </div>
        <div className={`${styles.btnbox} btnbox`}>
          <div className={styles.btnactive} ref={bookBtnRef} onClick={() => navigate("/booknow")}>
            Book Now
          </div>
          <div className={styles.btnsecondary} ref={pricingBtnRef} onClick={() => navigate("/pricing")}>
            Pricing
          </div>
        </div>
      </div>
      {props.image && (
        <div className={`${styles.imagesection} imagesection`}>
          <div className={styles.image}>
            <img
              src={props.image}
              alt="Service Presentation"
              width="600"
              height="400"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default LeftTextTemp;
