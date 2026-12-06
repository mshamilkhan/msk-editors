import { Link } from "react-router-dom";
import { ArrowUpRight, Bot, Globe, Megaphone, Palette, PenLine, Search, Target, Users, Video } from "lucide-react";
import SectionHeading from "../landing/SectionHeading";
import { services } from "../../data/startups";
import shared from "../landing/shared.module.css";
import styles from "./StartupServices.module.css";

const ICONS = {
  strategy: Target,
  content: PenLine,
  seo: Search,
  ads: Megaphone,
  leads: Users,
  web: Globe,
  social: Palette,
  video: Video,
  automation: Bot,
};

/** Everything a startup needs to grow, each linking to its full service page. */
export default function StartupServices() {
  return (
    <section className={shared.section}>
      <SectionHeading
        eyebrow="One team, every channel"
        title="Everything your startup needs to reach profit"
        subtitle="No juggling freelancers or five different agencies. One growth team plans, builds and runs it all, and reports on what matters: customers and revenue."
      />
      <div className={styles.grid}>
        {services.map((service) => {
          const Icon = ICONS[service.icon];
          return (
            <Link key={service.title} to={service.to} className={`${shared.card} ${styles.card}`} data-reveal>
              <span className={styles.icon}>
                <Icon aria-hidden="true" />
              </span>
              <h3 className={styles.title}>{service.title}</h3>
              <p className={styles.text}>{service.text}</p>
              <ArrowUpRight className={styles.arrow} aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
