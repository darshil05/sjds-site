import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/* Desktop-only "back to top" button that appears after the visitor has scrolled a screen or so. */
export default function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      className={`hidden lg:flex fixed bottom-6 right-6 z-40 w-12 h-12 items-center justify-center bg-[#112B3A] text-white shadow-lg shadow-[#0B1F2B]/25 hover:bg-[#0057C2] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0057C2] ${shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`}
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}
