import SectionHeading from "./SectionHeading";
import PillButton from "./PillButton";
import { whiteLabel } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./WhiteLabelVideo.module.css";

/** White label marketing feature with a wide looping video. */
export default function WhiteLabelVideo() {
  return (
    <section className={shared.section}>
      <SectionHeading eyebrow={whiteLabel.eyebrow} title={whiteLabel.title} subtitle={whiteLabel.text} />
      <div className={styles.frame} data-reveal>
        <video
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={whiteLabel.poster}
        >
          <source src={whiteLabel.video} type="video/mp4" />
        </video>
      </div>
      <div className={styles.action} data-reveal>
        <PillButton to="/white-label-marketing">Explore White Label</PillButton>
      </div>
    </section>
  );
}
