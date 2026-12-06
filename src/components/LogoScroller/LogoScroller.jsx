import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./LogoScroller.module.css";

gsap.registerPlugin(ScrollTrigger);

// Client logos l1.png … l16.png (from /public), listed twice
const logoNumbers = Array.from({ length: 16 }, (_, i) => i + 1);
const logos = [...logoNumbers, ...logoNumbers].map((n) => ({ src: `l${n}.png` }));

/** "Our Clients" infinite logo marquee; pauses on hover. */
const LogoScroller = () => {
  const headingRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useLayoutEffect(() => {
    if (!headingRef.current) return;
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.7,
        ease: "power2.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 80%", end: "bottom 50%", scrub: 1 },
      },
    );
  }, []);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    tweenRef.current = gsap.to(track, { xPercent: -50, ease: "none", duration: 20, repeat: -1 });
    const pause = () => tweenRef.current && tweenRef.current.pause();
    const play = () => tweenRef.current && tweenRef.current.play();
    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", play);
    return () => {
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", play);
      tweenRef.current && tweenRef.current.kill();
    };
  }, []);

  // The list is doubled again so the -50% loop is seamless
  const loopedLogos = [...logos, ...logos];

  return (
    <div className={styles.logoscrollmain}>
      <div className={styles.logoscrollText}>
        <h1 ref={headingRef}>Our Clients</h1>
      </div>
      <div className={styles.logoscrollWrapper}>
        <div className={styles.logoscrolllogo} ref={trackRef}>
          {loopedLogos.map((logo, index) => (
            <div key={index} className={styles.logoItem}>
              <img src={logo.src} alt={logo.alt} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoScroller;
