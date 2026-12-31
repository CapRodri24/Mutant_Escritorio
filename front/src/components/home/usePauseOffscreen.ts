// Marca el elemento con data-offscreen="true" mientras no se ve, para que el CSS
// pause sus animaciones infinitas y el celular no gaste trabajo en ellas.
import { useEffect, type RefObject } from "react";

export function usePauseOffscreen(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        el.dataset.offscreen = entry.isIntersecting ? "false" : "true";
      },
      { rootMargin: "100px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}
