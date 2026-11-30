import { useEffect, useState } from "react";

/** Skip WebGL nebula on narrow viewports or reduced motion (CPU / TBT). */
export function useWelcomePublicLightBackdrop(): boolean {
  const [light, setLight] = useState(() => {
    if (typeof window === "undefined") return true;
    return (
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  });

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setLight(narrow.matches || reduced.matches);
    narrow.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      narrow.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return light;
}