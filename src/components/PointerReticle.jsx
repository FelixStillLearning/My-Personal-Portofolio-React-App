import { useEffect, useRef, useState } from "react";

export default function PointerReticle() {
  const reticleRef = useRef(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (min-width: 960px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return undefined;

    let targetX = -120;
    let targetY = -120;
    let curX = -120;
    let curY = -120;
    let raf = 0;
    let visible = false;

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      }
      if (Math.abs(targetX - curX) > 0.25 || Math.abs(targetY - curY) > 0.25) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        curX = targetX;
        curY = targetY;
        visible = true;
      }
      const trigger = event.target?.closest?.("[data-cursor]");
      if (trigger) {
        setLabel(trigger.getAttribute("data-cursor") || "Inspect");
        setActive(true);
      } else {
        setActive(false);
      }
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const onLeave = () => setActive(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={reticleRef}
      className={active ? "pointer-reticle is-active" : "pointer-reticle"}
      aria-hidden="true"
    >
      <span>{label}</span>
    </div>
  );
}
