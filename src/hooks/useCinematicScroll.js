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
        lenis.scrollTo(target, { offset: -56, duration: 1.05 });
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

      // Shared scroll progress, chapter telemetry, title masks & fade-ins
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
                start: "top 90%",
                once: true,
              },
            },
          );
        });
      });

      // Desktop-exclusive cinematic choreography (>= 960px)
      mm.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
        // Scene 00: Frameless Hero 3-Layer Depth Scrub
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
            .to(".hero-depth-portrait", { scale: 1.07, xPercent: 3, yPercent: 5, opacity: 0.16, ease: "none" }, 0)
            .to(".hero-depth-back", { xPercent: -5, yPercent: -12, opacity: 0.2, ease: "none" }, 0)
            .to(".hero-depth-front", { xPercent: -2, yPercent: -18, opacity: 0.15, ease: "none" }, 0)
            .to(".hero-depth-copy", { yPercent: -14, opacity: 0.15, ease: "none" }, 0)
            .to(".hero-depth-meta", { yPercent: -18, opacity: 0.1, ease: "none" }, 0);
        }

        // Scene 01: PanganLink 720p-Locked Pinned Horizontal Filmstrip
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
              end: () => `+=${Math.max(1500, getDistance() * 1.1)}`,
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

        // Scene 02: SHIELD Unclipped Giant Title Drift + 3D Console Tilt-to-Flat
        const shieldScene = document.querySelector(".scene-shield");
        if (shieldScene) {
          gsap.fromTo(
            ".shield-giant-title",
            { xPercent: -4 },
            {
              xPercent: 4,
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
            ".shield-monolith-frame",
            { rotateX: 8, scale: 0.93, y: 28 },
            {
              rotateX: 0,
              scale: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: ".shield-stage-perspective",
                start: "top 88%",
                end: "top 26%",
                scrub: 0.75,
              },
            },
          );
        }

        // Scene 03: Health Navigator Dual Plates Subtle Scale Depth
        gsap.utils.toArray(".health-plate-frame").forEach((frame) => {
          gsap.fromTo(
            frame,
            { y: 34, scale: 0.97 },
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

        // Seamless Polarity Curtain Wipes (stays within 1.25% gutter so zero text clips mid-wipe)
        gsap.utils.toArray("[data-curtain]").forEach((curtain) => {
          gsap.fromTo(
            curtain,
            { clipPath: "inset(0% 1.25% 0% 1.25% round 20px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
              scrollTrigger: {
                trigger: curtain,
                start: "top 96%",
                end: "top 56%",
                scrub: 0.65,
              },
            },
          );
        });

        // Scene 04: GEOMORPH Alabaster Non-Colliding Asymmetric Drift
        const geoScene = document.querySelector(".scene-geomorph");
        if (geoScene) {
          gsap.fromTo(
            ".geo-float-title",
            { xPercent: -2 },
            {
              xPercent: 2,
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
            { y: 20, scale: 0.97 },
            {
              y: -14,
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

        // Scene 06: Open Source Kinetic Split Title + Asymmetric Slab Drift
        const ossScene = document.querySelector(".scene-oss");
        if (ossScene) {
          gsap.fromTo(
            ".oss-word-left",
            { xPercent: -5 },
            {
              xPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: ossScene,
                start: "top 90%",
                end: "top 25%",
                scrub: 0.7,
              },
            },
          );
          gsap.fromTo(
            ".oss-word-right",
            { xPercent: 5 },
            {
              xPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: ossScene,
                start: "top 90%",
                end: "top 25%",
                scrub: 0.7,
              },
            },
          );
          gsap.fromTo(
            ".oss-slab-offset",
            { y: 48 },
            {
              y: -16,
              ease: "none",
              scrollTrigger: {
                trigger: ".oss-go-diptych",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        }

        // Scene 07: Trajectory Live Crimson Spine + Overlapping Montage Parallax
        const expScene = document.querySelector(".scene-experience");
        if (expScene) {
          gsap.fromTo(
            ".timeline-spine-fill",
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".history-timeline",
                start: "top 72%",
                end: "bottom 55%",
                scrub: 0.6,
              },
            },
          );

          gsap.fromTo(
            ".montage-left",
            { y: 28 },
            {
              y: -20,
              ease: "none",
              scrollTrigger: {
                trigger: ".field-montage",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            },
          );
          gsap.fromTo(
            ".montage-center",
            { scale: 0.97 },
            {
              scale: 1.01,
              ease: "none",
              scrollTrigger: {
                trigger: ".field-montage",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            },
          );
          gsap.fromTo(
            ".montage-right",
            { y: 42 },
            {
              y: -26,
              ease: "none",
              scrollTrigger: {
                trigger: ".field-montage",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            },
          );
        }

        // Scene 08: Archive Floating Preview Parallax
        const archiveStage = document.querySelector(".archive-curtain-stage");
        if (archiveStage) {
          gsap.fromTo(
            archiveStage,
            { y: 32 },
            {
              y: -20,
              ease: "none",
              scrollTrigger: {
                trigger: ".scene-archive",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        }

        // Scene 09: Closing Poster Grand Settle
        const finale = document.querySelector(".closing-poster");
        if (finale) {
          gsap.fromTo(
            ".poster-lockup",
            { scale: 0.9, y: 34 },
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

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }
      window.setTimeout(() => {
        if (!cancelled) ScrollTrigger.refresh();
      }, 600);
    };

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
