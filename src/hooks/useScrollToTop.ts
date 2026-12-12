import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** How long to wait for a lazily loaded page to render the `#hash` target. */
const HASH_WAIT_MS = 3000;

/** Scrolls to the top on page change, or to the `#hash` target when one is present. */
export function useScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView();
      return;
    }

    // The page may still be loading (lazy route): start at the top, then jump once the target exists.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    const observer = new MutationObserver(() => {
      const el = document.getElementById(id);
      if (el) {
        observer.disconnect();
        el.scrollIntoView();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => observer.disconnect(), HASH_WAIT_MS);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [pathname, hash]);
}
