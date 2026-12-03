import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls to the section named in the URL hash (e.g. /#projects) after a
// route change, or back to the top when there is no hash.
export const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    // wait a tick so the home sections have rendered after navigating from /projects
    const timeout = setTimeout(() => {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 50);

    return () => clearTimeout(timeout);
  }, [pathname, hash]);

  return null;
};
