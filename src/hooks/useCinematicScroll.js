import { useEffect } from "react";

export function useCinematicScroll(onChapterChange) {
  useEffect(() => {
    const root = document.documentElement;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedQuery.matches) {
      root.classList.remove("cinematic-active");
      return undefined;
    }

    let cancelled = false;
    let mm = null;
    let lenis = null;
    let tickerFn = null;
    let gsapRef = null;
    let ScrollTriggerRef = null;

    const handleAnchorClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash.length < 2) return;
      const target = document.querySelector(hash);
      if (!target) return;
      if (lenis) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -64, duration: 1.05 });
        if (window.history?.pushState) {
          window.history.pushState(null, "", hash);
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    const setup = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      gsapRef = gsap;
      ScrollTriggerRef = ScrollTrigger;
      root.classList.add("cinematic-active");

      const finePointer = window.matchMedia("(pointer: fine) and (min-width: 960px)").matches;
      if (finePointer) {
        const { default: Lenis } = await import("lenis");
        if (cancelled) return;
        lenis = new Lenis({
          autoRaf: false,
          lerp: 0.095,
          smoothWheel: true,
          wheelMultiplier: 0.95,
        });
        lenis.on("scroll", ScrollTrigger.update);
        tickerFn = (time) => lenis?.raf(time * 1000);
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
      }

      mm = gsap.matchMedia();

      // Shared scroll progress bar & live chapter tracking (all viewports, motion-safe)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            root.style.setProperty("--scroll-progress", self.progress.toFixed(4));
          },
        });

        const chapterEls = Array.from(document.querySelectorAll("[data-chapter]"));
        for (const el of chapterEls) {
          const label = el.getAttribute("data-chapter");
          if (!label) continue;
          ScrollTrigger.create({
            trigger: el,
            start: "top 48%",
            end: "bottom 48%",
            refreshPriority: -2,
            onEnter: () => onChapterChange?.(label),
            onEnterBack: () => onChapterChange?.(label),
          });
        }

        // Masked display title wipes across all scenes
        gsap.utils.toArray("[data-wipe]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 108 },
            {
              yPercent: 0,
              duration: 0.78,
              ease: "power4.out",
              scrollTrigger: {
                trigger: el.closest("[data-scene]") || el,
                start: "top 86%",
                once: true,
              },
            },
          );
        });

        // Subtle narrative fade-rises
        gsap.utils.toArray("[data-fade]").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.68,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            },
          );
        });
      });

      // Desktop-exclusive cinematic choreography (>= 960px)
      mm.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
        // Scene 00: Hero 3-Layer Depth Scrub
        const heroEl = document.querySelector(".cinema-hero");
        if (heroEl) {
          const heroTl = gsap.timeline({
            scrollTrigger: {
              trigger: heroEl,
              start: "top top",
              end: "bottom top",
              scrub: 0.75,
            },
          });
          heroTl
            .to(".hero-depth-back", { xPercent: -7, yPercent: -18, opacity: 0.25, ease: "none" }, 0)
            .to(".hero-depth-portrait", { scale: 0.92, yPercent: 9, opacity: 0.4, ease: "none" }, 0)
            .to(".hero-depth-front", { xPercent: 8, yPercent: -14, ease: "none" }, 0)
            .to(".hero-depth-meta", { yPercent: -16, opacity: 0.15, ease: "none" }, 0);
        }

        // Scene 01: PanganLink Pinned Horizontal Filmstrip
        const stripSection = document.querySelector(".scene-pangan");
        const stripTrack = document.querySelector(".pangan-track");
        const stripCounter = document.querySelector(".pangan-counter-live");
        const stripBar = document.querySelector(".pangan-progress-fill");

        if (stripSection && stripTrack) {
          const getDistance = () => Math.max(0, stripTrack.scrollWidth - window.innerWidth);

          const horizontalTl = gsap.timeline({
            scrollTrigger: {
              trigger: stripSection,
              pin: true,
              scrub: 0.8,
              start: "top top",
              end: () => `+=${Math.max(1400, getDistance() * 1.1)}`,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              refreshPriority: 2,
              onUpdate: (self) => {
                if (stripBar) {
                  stripBar.style.transform = `scaleX(${Math.max(0.05, self.progress).toFixed(4)})`;
                }
                if (stripCounter) {
                  const frame = self.progress < 0.36 ? "01" : self.progress < 0.7 ? "02" : "03";
                  stripCounter.textContent = frame;
                }
              },
            },
          });

          horizontalTl
            .to(stripTrack, { x: 0, duration: 0.08, ease: "none" })
            .to(stripTrack, { x: () => -getDistance(), duration: 0.92, ease: "none" });

          gsap.utils.toArray(".pangan-plate-img").forEach((img) => {
            gsap.fromTo(
              img,
              { scale: 1.05, xPercent: -2 },
              {
                scale: 1,
                xPercent: 2,
                ease: "none",
                scrollTrigger: {
                  trigger: img.closest(".pangan-slide"),
                  containerAnimation: horizontalTl,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              },
            );
          });
        }

        // Scene 02: SHIELD Slicing Title + Full-Bleed Cinema Expansion
        const shieldScene = document.querySelector(".scene-shield");
        if (shieldScene) {
          gsap.fromTo(
            ".shield-giant-title",
            { xPercent: -5 },
            {
              xPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: shieldScene,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            },
          );
          gsap.fromTo(
            ".shield-cinema-stage",
            { clipPath: "inset(7% 6% 7% 6% round 14px)", scale: 0.96 },
            {
              clipPath: "inset(0% 0% 0% 0% round 10px)",
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".shield-cinema-stage",
                start: "top 86%",
                end: "top 24%",
                scrub: 0.7,
              },
            },
          );
        }

        // Scene 03: Health Navigator Dual Plates Subtle Scale Depth
        gsap.utils.toArray(".health-plate-frame").forEach((frame) => {
          gsap.fromTo(
            frame,
            { y: 36, scale: 0.97 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top 92%",
                end: "top 38%",
                scrub: 0.65,
              },
            },
          );
        });

        // Scene 04: GEOMORPH Alabaster Asymmetric Counter-Drift
        const geoScene = document.querySelector(".scene-geomorph");
        if (geoScene) {
          gsap.fromTo(
            ".geo-float-title",
            { y: 40 },
            {
              y: -36,
              ease: "none",
              scrollTrigger: {
                trigger: geoScene,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            },
          );
          gsap.fromTo(
            ".geo-showcase-frame",
            { y: 24, scale: 0.97 },
            {
              y: -24,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: geoScene,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            },
          );
        }

        // Scene 05: JejakBalita Staggered Gallery Wall Differential Parallax
        const jbScene = document.querySelector(".scene-jejak");
        if (jbScene) {
          gsap.fromTo(
            ".jb-col-left",
            { y: 18 },
            {
              y: -24,
              ease: "none",
              scrollTrigger: {
                trigger: jbScene,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            },
          );
          gsap.fromTo(
            ".jb-col-right",
            { y: 64 },
            {
              y: -52,
              ease: "none",
              scrollTrigger: {
                trigger: jbScene,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            },
          );
        }

        // Scene 07: Field Photography Triptych Parallax
        gsap.utils.toArray(".triptych-photo img").forEach((img, idx) => {
          gsap.fromTo(
            img,
            { yPercent: idx % 2 === 0 ? -6 : 6, scale: 1.1 },
            {
              yPercent: idx % 2 === 0 ? 6 : -6,
              scale: 1.1,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest(".triptych-photo"),
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        // Scene 08: Closing Poster Grand Settle
        const finale = document.querySelector(".closing-poster");
        if (finale) {
          gsap.fromTo(
            ".poster-lockup",
            { scale: 0.9, y: 36 },
            {
              scale: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: ".closing-band",
                start: "top 90%",
                end: "center center",
                scrub: 0.7,
              },
            },
          );
        }
      });

      // Refresh ScrollTrigger once fonts and images finish sizing
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }
      window.setTimeout(() => {
        if (!cancelled) ScrollTrigger.refresh();
      }, 600);
    };

    // Defer setup slightly so initial above-the-fold paint is completely unblocked
    const rafId = window.requestAnimationFrame(() => {
      void setup();
    });

    const onReducedChange = (event) => {
      if (event.matches) {
        root.classList.remove("cinematic-active");
        mm?.revert();
        if (tickerFn && gsapRef) gsapRef.ticker.remove(tickerFn);
        lenis?.destroy();
        lenis = null;
      }
    };
    reducedQuery.addEventListener("change", onReducedChange);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("click", handleAnchorClick);
      reducedQuery.removeEventListener("change", onReducedChange);
      mm?.revert();
      if (tickerFn && gsapRef) gsapRef.ticker.remove(tickerFn);
      lenis?.destroy();
      ScrollTriggerRef?.getAll().forEach((st) => st.kill());
      root.classList.remove("cinematic-active");
    };
  }, [onChapterChange]);
}
