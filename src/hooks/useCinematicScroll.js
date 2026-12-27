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
    let panganTrigger = null;

    const handleAnchorClick = (event) => {
      // Allow clicking PanganLink step buttons on desktop to jump to that panel
      const stepBtn = event.target.closest?.("[data-reel-step]");
      if (stepBtn && panganTrigger && window.innerWidth >= 960) {
        const idx = Number(stepBtn.getAttribute("data-reel-step"));
        if (!Number.isNaN(idx)) {
          const totalPanels = 6;
          const progress = 0.05 + (0.88 * idx) / (totalPanels - 1);
          const targetY =
            panganTrigger.start + (panganTrigger.end - panganTrigger.start) * progress;
          if (lenis) {
            lenis.scrollTo(targetY, { duration: 0.85 });
          } else {
            window.scrollTo({ top: targetY, behavior: "smooth" });
          }
          return;
        }
      }

      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash.length < 2) return;
      const target = document.querySelector(hash);
      if (!target) return;
      if (lenis) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -56, duration: 0.95 });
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
          lerp: 0.1,
          smoothWheel: true,
          wheelMultiplier: 0.95,
        });
        lenis.on("scroll", ScrollTrigger.update);
        tickerFn = (time) => lenis?.raf(time * 1000);
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
      }

      mm = gsap.matchMedia();

      // Shared progress bar, live chapter readout, and early non-blank reveals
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
            start: "top 52%",
            end: "bottom 52%",
            refreshPriority: -2,
            onEnter: () => onChapterChange?.(label),
            onEnterBack: () => onChapterChange?.(label),
          });
        }

        gsap.utils.toArray("[data-wipe]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 100 },
            {
              yPercent: 0,
              duration: 0.62,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el.closest("[data-scene]") || el,
                start: "top 96%",
                once: true,
              },
            },
          );
        });

        gsap.utils.toArray("[data-fade]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 16 },
            {
              y: 0,
              duration: 0.48,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 98%",
                once: true,
              },
            },
          );
        });
      });

      // Desktop-exclusive symmetrical choreography (>= 960px)
      mm.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
        // Scene 00: Hero portrait subtle scale inside frame (never fades to dark void)
        const heroPortrait = document.querySelector(".hero-portrait-img");
        if (heroPortrait) {
          gsap.fromTo(
            heroPortrait,
            { scale: 1 },
            {
              scale: 1.06,
              ease: "none",
              scrollTrigger: {
                trigger: ".sym-hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.7,
              },
            },
          );
        }

        // Scene 01: PanganLink 6-Panel Uniform Centered Horizontal Reel
        const stripSection = document.querySelector(".sym-reel-scene");
        const stripTrack = document.querySelector(".pangan-track");
        const stripCounter = document.querySelector(".pangan-counter-live");
        const stripBar = document.querySelector(".pangan-progress-fill");
        const stepEls = Array.from(document.querySelectorAll("[data-reel-step]"));

        if (stripSection && stripTrack) {
          const getDistance = () => Math.max(0, stripTrack.scrollWidth - window.innerWidth);
          const totalPanels = Math.max(1, stepEls.length);

          const horizontalTl = gsap.timeline({
            scrollTrigger: {
              trigger: stripSection,
              pin: true,
              scrub: 0.35,
              start: "top top",
              end: () => `+=${Math.max(3600, Math.round(getDistance() * 0.65))}`,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              refreshPriority: 2,
              onUpdate: (self) => {
                const clamped = Math.min(1, Math.max(0, (self.progress - 0.05) / 0.88));
                if (stripBar) {
                  stripBar.style.transform = `scaleX(${Math.max(1 / totalPanels, clamped).toFixed(4)})`;
                }
                const activeIdx = Math.min(
                  totalPanels - 1,
                  Math.max(0, Math.round(clamped * (totalPanels - 1))),
                );
                if (stripCounter) {
                  stripCounter.textContent = `0${activeIdx + 1}`;
                }
                for (let i = 0; i < stepEls.length; i++) {
                  stepEls[i].classList.toggle("is-active", i === activeIdx);
                }
              },
            },
          });

          panganTrigger = horizontalTl.scrollTrigger;

          horizontalTl
            .to(stripTrack, { x: 0, duration: 0.05, ease: "none" })
            .to(stripTrack, { x: () => -getDistance(), duration: 0.88, ease: "none" })
            .to(stripTrack, { x: () => -getDistance(), duration: 0.07, ease: "none" });

          // Subtle horizontal parallax inside each clipped screenshot stage
          gsap.utils.toArray(".pangan-plate-img").forEach((img) => {
            gsap.fromTo(
              img,
              { scale: 1.03, xPercent: -1.8 },
              {
                scale: 1,
                xPercent: 1.8,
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

        // Subtle interior image settle across unified project frames & gallery triptych
        gsap.utils.toArray(".sym-stage-img, .sym-triptych-img").forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.03 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest(".sym-project-frame, .sym-triptych-card") || img,
                start: "top bottom",
                end: "center center",
                scrub: 0.7,
              },
            },
          );
        });
      });

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }
      window.setTimeout(() => {
        if (!cancelled) ScrollTrigger.refresh();
      }, 500);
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
      panganTrigger = null;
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
