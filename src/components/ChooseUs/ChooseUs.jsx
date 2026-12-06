import { useLayoutEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ChooseUs.module.css";

gsap.registerPlugin(ScrollTrigger);

// Icons are served from /public
const services = [
  { box: "cbox", icon: "./gd.png", title: "Graphic Design", to: "/socialmediadesign", text: "From brand identity to daily posts, we create visuals that elevate how people see your business." },
  { box: "cboxyellow", icon: "./automation.png", title: "Business Automation", to: "/business-automation-ai-agents", text: "We build automated workflows so your leads, bookings and follow ups run without manual effort." },
  { box: "cboxpurple", icon: "./video.png", title: "Video Editing", to: "/videoedit", text: "High retention videos for Instagram, TikTok and YouTube that maximise engagement." },
  { box: "cboxgreen", icon: "./google.png", title: "Google Business Profile Management", to: "/google-business-profile-optimization", text: "We keep your profile active and optimised so you rank higher and attract consistent local leads." },
  { box: "cbox", icon: "./social media.png", title: "Social Media to Income Channel", to: "/social-media-income", text: "We make your social media a platoform for another income channel" },
  { box: "cboxgreen", icon: "./SEO.png", title: "SEO", to: "/seo", text: "We optimise your website and content so you climb Google search results and grow organically." },
  { box: "cboxpurple", icon: "./website.png", title: "Website Development", to: "/websitedevelopment", text: "Fast, modern and high converting websites built to turn traffic into clients." },
  { box: "cboxyellow", icon: "./content.png", title: "Content Writing", to: "/contentwriting", text: "Clear and persuasive content for websites, ads, blogs and social media." },
  { box: "cbox", icon: "./business.png", title: "Business Development", to: "/google-business-profile-optimization", text: "We help businesses scale through better branding, structure and digital strategy." },
  { box: "cboxgreen", icon: "./ads.png", title: "Ads Campaigns", to: "/paid-ads-marketing", text: "We manage targeted Meta and Google ads that deliver measurable results." },
];

/** "Our Services" grid with tilt-on-hover cards. */
const ChooseUs = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cardSelector = `.${styles.cbox}, .${styles.cboxyellow}, .${styles.cboxpurple}, .${styles.cboxgreen}`;

      gsap.from(cardSelector, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 40%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.utils.toArray(cardSelector).forEach((card) => {
        const scaleTween = gsap.to(card, { scale: 1.05, duration: 0.35, ease: "power2.out", paused: true });
        const glowTween = gsap.to(card, {
          background: "linear-gradient(145deg, rgba(40, 205, 255, 0.10), rgba(255, 255, 255, 0.03))",
          duration: 0.35,
          ease: "power1.inOut",
          paused: true,
        });

        const onMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rotateY = (x / rect.width - 0.5) * 10;
          const rotateX = (y / rect.height - 0.5) * -10;
          gsap.to(card, { rotateY, rotateX, duration: 0.3, ease: "power2.out" });
        };
        const resetTilt = () => {
          gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.45, ease: "power3.out" });
        };

        card.addEventListener("mouseenter", () => {
          scaleTween.play();
          glowTween.play();
        });
        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", () => {
          scaleTween.reverse();
          glowTween.reverse();
          resetTilt();
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.chooseusbox} ref={containerRef}>
      <div className={styles.choosehead}>
        <h1>Our Services</h1>
      </div>
      <div className={styles.choosegrid}>
        {services.map((service, index) => (
          <div key={index} className={styles[service.box]} onClick={() => navigate(service.to)}>
            <img src={service.icon} alt="" />
            <h2>{service.title}</h2>
            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseUs;
