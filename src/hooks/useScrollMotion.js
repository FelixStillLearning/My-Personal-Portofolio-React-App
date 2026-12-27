import { useEffect } from "react";

export function useScrollMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduced.matches) {
      root.classList.remove("motion-ready");
      return undefined;
    }

    root.classList.add("motion-ready");

    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    const revealAll = () => {
      for (const el of targets) el.classList.add("is-visible");
    };

    const revealInView = () => {
      const cutoff = window.innerHeight + 100;
      for (const el of targets) {
        if (el.classList.contains("is-visible")) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff) {
          el.classList.add("is-visible");
        }
      }
    };

    if (!("IntersectionObserver" in window)) {
      revealAll();
      return () => root.classList.remove("motion-ready");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" },
    );

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 40) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    }

    let frame = 0;
    const updateScroll = () => {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      root.style.setProperty("--scroll-progress", ratio.toFixed(4));
      revealInView();
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);

    const onMotionChange = (event) => {
      if (event.matches) {
        root.classList.remove("motion-ready");
        revealAll();
      }
    };
    reduced.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
      reduced.removeEventListener("change", onMotionChange);
      if (frame) window.cancelAnimationFrame(frame);
      root.classList.remove("motion-ready");
    };
  }, []);
}
