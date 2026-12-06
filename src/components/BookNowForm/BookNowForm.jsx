import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import toast from "react-hot-toast";
import styles from "./BookNowForm.module.css";

gsap.registerPlugin(ScrollTrigger);

const BOOKING_ENDPOINT = "https://msk-editors-email-module.vercel.app/api/book-now";

const initialForm = { name: "", contact: "", email: "", service: "", description: "" };

const fields = [
  { label: "Name", name: "name", type: "text", placeholder: "Write your name" },
  { label: "Contact", name: "contact", type: "tel", placeholder: "+92-3091543115" },
  { label: "Email", name: "email", type: "email", placeholder: "contact@mskeditors.com" },
  {
    label: "Service you want",
    name: "service",
    type: "text",
    placeholder: "Website development, Social Media Designs",
  },
];

/** titleAs: "h1" on the /booknow page (its main heading), "h2" everywhere else. */
const BookNowForm = ({ titleAs: Title = "h2" }) => {
  const [formData, setFormData] = useState(initialForm);
  const [isSending, setIsSending] = useState(false);
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;
    setIsSending(true);
    try {
      const res = await fetch(BOOKING_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setFormData(initialForm);
      if (!res.ok || !data || !data.success) {
        const message = data?.error || "Failed to send booking. Try again.";
        toast.error(message);
        console.error("Server error:", data);
        setIsSending(false);
        return;
      }
      toast.success("Booking sent!");
    } catch (err) {
      console.error("Network error:", err);
      toast.error("Network error. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
      });

      const titleSpans = titleRef.current.querySelectorAll("span");
      gsap.from(titleSpans, {
        yPercent: 120,
        opacity: 0,
        rotationX: 80,
        transformOrigin: "bottom center",
        duration: 1.2,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: titleRef.current, start: "top 85%" },
      });

      gsap.from(cardRef.current, {
        opacity: 0,
        x: 100,
        rotationY: 25,
        transformOrigin: "left center",
        duration: 1.4,
        ease: "power4.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(cardRef.current.querySelectorAll("input, textarea, button"), {
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        delay: 0.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 95%",
          toggleActions: "play none none none",
        },
      });

      ScrollTrigger.refresh(true);
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const buttonHoverIn = (el) => {
    gsap.to(el, {
      backgroundColor: "#007aff",
      scale: 1.05,
      boxShadow: "0 0 25px rgba(30, 203, 255, 0.6)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const buttonHoverOut = (el) => {
    gsap.to(el, {
      backgroundColor: "#268ddcff",
      scale: 1,
      boxShadow: "0 0 0 rgba(0,0,0,0)",
      duration: 0.4,
      ease: "power2.inOut",
    });
  };

  const fieldFocus = (el) => {
    gsap.to(el.parentElement, {
      borderColor: "#1ebfffff",
      boxShadow: "0 0 10px rgba(30, 203, 255, 0.4)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const fieldBlur = (el) => {
    gsap.to(el.parentElement, {
      borderColor: "#2b2b2b",
      boxShadow: "0 0 0 rgba(0,0,0,0)",
      duration: 0.4,
      ease: "power2.inOut",
    });
  };

  return (
    <section className={styles.bookingSection} ref={sectionRef}>
      <div className={styles.contentGrid}>
        <div className={styles.titleContainer}>
          <Title className={styles.bookingTitle} ref={titleRef}>
            <span className={styles.bookingTitleBook}>BOOK</span>
            <span className={styles.bookingTitleNow}>NOW</span>
          </Title>
        </div>

        <div className={styles.bookingFormCard} ref={cardRef}>
          <form onSubmit={handleSubmit}>
            {fields.map((field, index) => (
              <div key={index} className={styles.formField}>
                <label htmlFor={field.name} className={styles.formLabel}>
                  {field.label}
                </label>
                <div className={styles.formInputWrapper}>
                  <input
                    type={field.type}
                    id={field.name}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleChange}
                    onFocus={(e) => fieldFocus(e.currentTarget)}
                    onBlur={(e) => fieldBlur(e.currentTarget)}
                    className={styles.formInput}
                    required
                    disabled={isSending}
                  />
                </div>
              </div>
            ))}

            <div className={styles.formField}>
              <label htmlFor="description" className={styles.formLabel}>
                Description
              </label>
              <div className={styles.formInputWrapper}>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Description of what actually you want"
                  value={formData.description}
                  onChange={handleChange}
                  onFocus={(e) => fieldFocus(e.currentTarget)}
                  onBlur={(e) => fieldBlur(e.currentTarget)}
                  className={styles.formTextarea}
                  rows="3"
                  required
                  disabled={isSending}
                />
              </div>
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              onMouseEnter={(e) => !isSending && buttonHoverIn(e.currentTarget)}
              onMouseLeave={(e) => !isSending && buttonHoverOut(e.currentTarget)}
              disabled={isSending}
              aria-busy={isSending}
            >
              {isSending ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookNowForm;
