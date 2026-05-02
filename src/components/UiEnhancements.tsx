import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const UiEnhancements = () => {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setShowTop(scrollTop > 300);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 z-[140] h-1 w-full bg-transparent">
        <div className="h-full bg-primary transition-all duration-150" style={{ width: `${Math.min(progress, 100)}%` }} />
      </div>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-20 left-3 z-[110] h-10 w-10 rounded-full bg-secondary text-secondary-foreground shadow-xl transition-all hover:bg-[hsl(var(--secondary-dark))] sm:bottom-6 sm:left-4 sm:h-11 sm:w-11 ${showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
        aria-label="Back to top"
      >
        <ArrowUp className="mx-auto h-5 w-5" />
      </button>
    </>
  );
};

export default UiEnhancements;

