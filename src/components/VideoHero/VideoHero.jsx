import styles from "./VideoHero.module.css";

/**
 * Full-screen background video with a centred title, used at the top of every service page.
 * `inlineStyle={false}` renders the <video> without the inline cover style (used on the automation pages).
 */
export default function VideoHero({ title, poster, src, preload = "auto", inlineStyle = true }) {
  return (
    <div className={styles.topvideo}>
      <video
        autoPlay
        muted
        loop
        playsInline
        preload={preload}
        poster={poster}
        style={inlineStyle ? { width: "100%", height: "100%", objectFit: "cover" } : undefined}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <h1 className={styles.centerText}>{title}</h1>
    </div>
  );
}
