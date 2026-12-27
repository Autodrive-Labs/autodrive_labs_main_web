"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useAutopilot } from "./AutopilotStage";

gsap.registerPlugin(useGSAP);

const MOUSE_AND_MOTION =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const RING = 34;
const WRAP_GAP = 12;
const PULL = { x: 5, y: 4 };

const clamp = gsap.utils.clamp(-1, 1);

/**
 * Mouse effects: a ring that trails the cursor, a light on the background grid,
 * the phone's tilt, and a ripple when autopilot turns on. Decorative only, and
 * inactive on touch screens and with reduced motion.
 *
 * Elements choose how the ring treats them with `data-cursor`:
 * "wrap" (ring outlines it), "magnet" (also pulls it to the cursor), "hide".
 */
export function CursorEffects() {
  const { on } = useAutopilot();
  const glow = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ripple = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0, visible: false });
  const aimTilt = useRef<(() => void) | null>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOUSE_AND_MOTION, () => {
      const layerEl = layer.current;
      const ringEl = ring.current;
      const dotEl = dot.current;
      const glowEl = glow.current;
      const page = layerEl?.closest<HTMLElement>("[data-autopilot]");
      const phone = page?.querySelector<HTMLElement>(".phone-tilt");
      const magnet = page?.querySelector<HTMLElement>(
        '[data-cursor="magnet"]'
      );
      if (!layerEl || !ringEl || !dotEl || !glowEl || !page || !phone || !magnet)
        return;

      const p = pointer.current;
      // Eased values; render() copies them to the page once per frame.
      const s = { x: 0, y: 0, w: RING, h: RING, gx: 0, gy: 0, tx: 0, ty: 0 };
      const ease = (key: keyof typeof s, duration: number) =>
        gsap.quickTo(s, key, { duration, ease: "power3" });
      const to = {
        x: ease("x", 0.35),
        y: ease("y", 0.35),
        w: ease("w", 0.35),
        h: ease("h", 0.35),
        gx: ease("gx", 0.7),
        gy: ease("gy", 0.7),
        tx: ease("tx", 0.9),
        ty: ease("ty", 0.9),
      };
      const pullX = gsap.quickTo(magnet, "x", { duration: 0.4, ease: "power3" });
      const pullY = gsap.quickTo(magnet, "y", { duration: 0.4, ease: "power3" });

      let mode = "";
      let target: HTMLElement | null = null;
      let last = "";

      function render() {
        const frame = `${Object.values(s).join()},${p.x},${p.y},${mode}`;
        if (frame === last) return;
        last = frame;

        // The further the ring lags behind the cursor, the more it stretches.
        const dx = p.x - s.x;
        const dy = p.y - s.y;
        const stretch = mode ? 0 : Math.min(Math.hypot(dx, dy) / 260, 0.45);
        const angle = stretch ? Math.atan2(dy, dx) : 0;
        ringEl!.style.width = `${s.w}px`;
        ringEl!.style.height = `${s.h}px`;
        ringEl!.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%) rotate(${angle}rad) scale(${1 + stretch}, ${1 - stretch * 0.6})`;
        dotEl!.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`;
        glowEl!.style.setProperty("--mx", `${s.gx}px`);
        glowEl!.style.setProperty("--my", `${s.gy}px`);
        phone!.style.setProperty("--tx", s.tx.toFixed(4));
        phone!.style.setProperty("--ty", s.ty.toFixed(4));
      }

      function tilt() {
        const active = p.visible && page!.dataset.autopilot === "on";
        const box = phone!.getBoundingClientRect();
        const dx = p.x - (box.left + box.width / 2);
        const dy = p.y - (box.top + box.height / 2);
        to.tx(active ? clamp(dx / (window.innerWidth / 2)) : 0);
        to.ty(active ? clamp(dy / (window.innerHeight / 2)) : 0);
      }

      function setTarget(next: HTMLElement | null) {
        if (next === target) return;
        target = next;
        mode = next?.dataset.cursor ?? "";
        layerEl!.dataset.mode = mode;
        const box =
          next && mode !== "hide" ? next.getBoundingClientRect() : null;
        to.w(box ? box.width + WRAP_GAP : RING);
        to.h(box ? box.height + WRAP_GAP : RING);
        if (mode !== "magnet") {
          pullX(0);
          pullY(0);
        }
      }

      function onMove(e: PointerEvent) {
        if (e.pointerType !== "mouse") return;
        const entering = !p.visible;
        p.x = e.clientX;
        p.y = e.clientY;
        p.visible = true;

        // A slider drag keeps its outline even when the mouse leaves the track.
        if (!(mode === "wrap" && e.buttons)) {
          setTarget(
            (e.target as Element | null)?.closest<HTMLElement>(
              "[data-cursor]"
            ) ?? null
          );
        }

        let { x, y } = p;
        if (target && mode !== "hide") {
          const box = target.getBoundingClientRect();
          x = box.left + box.width / 2;
          y = box.top + box.height / 2;
          if (mode === "magnet") {
            // Measure from where the button rests, not where it is pulled to.
            // Its own pixels are larger than the screen's on big monitors.
            const zoom = box.width / target.offsetWidth;
            x -= Number(gsap.getProperty(target, "x")) * zoom;
            y -= Number(gsap.getProperty(target, "y")) * zoom;
            const moveX = clamp((p.x - x) / (box.width / 2)) * PULL.x;
            const moveY = clamp((p.y - y) / (box.height / 2)) * PULL.y;
            pullX(moveX);
            pullY(moveY);
            x += moveX * zoom;
            y += moveY * zoom;
          }
        }

        const origin = page!.getBoundingClientRect();
        const gx = p.x - origin.left;
        const gy = p.y - origin.top;
        if (entering) {
          // Appear at the cursor instead of flying in from the last position.
          to.x(x, x);
          to.y(y, y);
          to.gx(gx, gx);
          to.gy(gy, gy);
          layerEl!.dataset.visible = glowEl!.dataset.visible = "true";
        } else {
          to.x(x);
          to.y(y);
          to.gx(gx);
          to.gy(gy);
        }
        tilt();
      }

      function onLeave() {
        p.visible = false;
        setTarget(null);
        delete layerEl!.dataset.visible;
        delete glowEl!.dataset.visible;
        tilt();
      }

      const html = document.documentElement;
      window.addEventListener("pointermove", onMove, { passive: true });
      html.addEventListener("pointerleave", onLeave);
      gsap.ticker.add(render);
      aimTilt.current = tilt;

      return () => {
        window.removeEventListener("pointermove", onMove);
        html.removeEventListener("pointerleave", onLeave);
        gsap.ticker.remove(render);
        aimTilt.current = null;
        p.visible = false;
        delete layerEl.dataset.visible;
        delete glowEl.dataset.visible;
        phone.style.removeProperty("--tx");
        phone.style.removeProperty("--ty");
      };
    });
  });

  useGSAP(
    () => {
      aimTilt.current?.();
      const { x, y, visible } = pointer.current;
      if (!on || !visible) return;
      gsap.fromTo(
        ripple.current,
        { x, y, xPercent: -50, yPercent: -50, scale: 0, opacity: 0.9 },
        {
          scale: 1,
          opacity: 0,
          duration: 1.3,
          ease: "power2.out",
          overwrite: true,
        }
      );
    },
    { dependencies: [on] }
  );

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div ref={glow} className="cursor-glow" />
      </div>

      <div ref={layer} className="cursor-layer" aria-hidden="true">
        <div ref={ripple} className="cursor-ripple" />
        <div ref={ring} className="cursor-ring" />
        <div ref={dot} className="cursor-dot" />
      </div>
    </>
  );
}
