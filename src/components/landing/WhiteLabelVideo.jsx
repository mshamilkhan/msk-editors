import SectionHeading from "./SectionHeading";
import PillButton from "./PillButton";
import LazyVideo from "./LazyVideo";
import { whiteLabel } from "../../data/landing";
import shared from "./shared.module.css";
import styles from "./WhiteLabelVideo.module.css";

/** White label marketing feature with a wide looping video. */
export default function WhiteLabelVideo() {
  return (
    <section className={shared.section}>
      <SectionHeading eyebrow={whiteLabel.eyebrow} title={whiteLabel.title} subtitle={whiteLabel.text} />
      <div className={styles.frame} data-reveal>
        <LazyVideo
          className={styles.video}
          src={whiteLabel.video}
          poster={whiteLabel.poster}
          label="White label marketing video"
        />
      </div>
      <div className={styles.action} data-reveal>
        <PillButton to="/white-label-marketing">Explore White Label</PillButton>
      </div>
    </section>
  );
}
