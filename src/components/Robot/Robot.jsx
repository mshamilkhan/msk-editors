import { lazy, Suspense, useEffect, useRef, useState } from "react";
import styles from "./Robot.module.css";

const Spline = lazy(() => import("@splinetool/react-spline"));

const SCENE_URL = "https://prod.spline.design/r1JrGyWkGS7B46Om/scene.splinecode";

/** Spline 3D robot background. Only mounts when scrolled near and pauses while the tab is hidden. */
export default function Robot() {
  const containerRef = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setIsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3, rootMargin: "200px" },
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) setIsActive(false);
      else setIsActive(true);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  return (
    <div ref={containerRef} className={styles.splineBg}>
      <div className={styles.blue}></div>
      {isVisible && isActive && (
        <Suspense fallback={<div className={styles.loader}>Loading 3D…</div>}>
          <Spline
            scene={SCENE_URL}
            onLoad={() => setIsLoaded(true)}
            style={{ opacity: isLoaded ? 1 : 0, transition: "opacity 0.4s ease" }}
          />
        </Suspense>
      )}
      {!isLoaded && isVisible && <div className={styles.loaderOverlay}>Loading animation...</div>}
    </div>
  );
}
