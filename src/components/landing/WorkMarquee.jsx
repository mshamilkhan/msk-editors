import { clientCards } from "../../data/landing";
import styles from "./WorkMarquee.module.css";

/** Client logo on a white badge, or the monogram when no logo file exists. */
function ClientLogo({ client, large = false }) {
  const className = `${styles.logo} ${large ? styles.logoLarge : ""}`;
  return client.logo ? (
    <span className={className}>
      <img className={styles.logoImage} src={client.logo} alt={`${client.name} logo`} loading="lazy" />
    </span>
  ) : (
    <span className={`${className} ${styles.monogram}`}>{client.monogram}</span>
  );
}

/** "Clients we've worked with": endless row of client result cards (pauses on hover). */
export default function WorkMarquee() {
  const loop = [...clientCards, ...clientCards];
  return (
    <section className={styles.wrap}>
      <h2 className={styles.label} data-reveal>
        Clients we've worked with
      </h2>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {loop.map((client, i) => (
            <article key={i} className={styles.card} aria-hidden={i >= clientCards.length}>
              <div className={styles.media}>
                {client.image ? (
                  <img className={styles.image} src={client.image} alt={client.name} loading="lazy" />
                ) : (
                  <div className={styles.logoStage}>
                    <ClientLogo client={client} large />
                  </div>
                )}
              </div>

              <div className={styles.body}>
                <div className={styles.head}>
                  <ClientLogo client={client} />
                  <div className={styles.names}>
                    <h3 className={styles.name}>{client.name}</h3>
                    <p className={styles.category}>{client.category}</p>
                  </div>
                </div>
                <p className={styles.metric}>{client.metric}</p>
                <p className={styles.result}>{client.result}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
