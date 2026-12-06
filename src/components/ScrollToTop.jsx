import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Opens every new page at the top. Without this, clicking a link at the bottom
 * of one page (e.g. in the footer) opens the next page still scrolled down.
 * Links to a section on the same page (#results) still scroll to that section.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
