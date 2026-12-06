import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import styles from "./shared.module.css";

/**
 * Rounded call-to-action button with a chevron.
 * Pass `to` for an internal route or `href` for an external link.
 */
export default function PillButton({ to, href, children, variant = "primary" }) {
  const className = `${styles.pill} ${styles[variant]}`;
  const content = (
    <>
      <span>{children}</span>
      <ChevronRight aria-hidden="true" />
    </>
  );
  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={className}
        {...(external && !href.includes("mskeditors.com") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link to={to} className={className}>
      {content}
    </Link>
  );
}
