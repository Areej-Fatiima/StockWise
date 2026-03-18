import { useLocation } from 'react-router-dom';

/**
 * Wrapper for smooth page transitions
 */
export function PageTransition({ children }) {
  const location = useLocation();

  return (
    <div
      key={location.pathname}
      className="animate-fade-in"
    >
      {children}
    </div>
  );
}
