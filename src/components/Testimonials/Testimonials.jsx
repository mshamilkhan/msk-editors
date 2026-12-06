import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote:
      "Our workshop technicians are factory trained to undertake all your repair and service requirements having attended Ducati, Aprilia and Moto Guzzi factory courses.",
    author: "Raymon Surron",
    image: "man1.png",
    rating: 5,
  },
  {
    quote:
      "Exceptional service! They handled my complicated repair quickly and professionally. Highly recommend their certified team for any high-end bike work.",
    author: "Clara Victor",
    image: "woman1.png",
    rating: 5,
  },
  {
    quote:
      "The quality of work is unparalleled. It's clear they use genuine parts and have immense expertise with Italian motorcycles.",
    author: "Emily Clark",
    image: "woman2.png",
    rating: 5,
  },
];

const FALLBACK_IMAGE = "https://placehold.co/400x400/171717/f1f1f1?text=User+Picture";

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <svg
        key={i}
        className={styles.starIcon}
        viewBox="0 0 20 20"
        fill={i < rating ? "#2699dcff" : "#6b7280"}
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.817 2.045a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.817-2.045a1 1 0 00-1.176 0l-2.817 2.045c-.785.57-1.84-.197-1.54-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.01 8.729c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z" />
      </svg>,
    );
  }
  return <div className={styles.ratingContainer}>{stars}</div>;
};

const Testimonials = () => (
  <section className={styles.testimonialSection}>
    <h2 className={styles.testimonialTitle}>TESTIMONIALS</h2>
    <div className={styles.cardsContainer}>
      {testimonials.map((t, index) => (
        <div key={index} className={styles.testimonialCard}>
          <div className={styles.cardImageWrapper}>
            <img
              src={t.image}
              alt={`Testimonial from ${t.author}`}
              className={styles.cardImage}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = FALLBACK_IMAGE;
              }}
            />
            <div className={styles.cardImageOverlay}>
              <StarRating rating={t.rating} />
              <p className={styles.cardContentText}>{t.quote}</p>
              <p className={styles.cardAuthor}>- {t.author}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;
