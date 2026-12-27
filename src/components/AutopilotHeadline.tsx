"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useAutopilot } from "./AutopilotStage";

gsap.registerPlugin(useGSAP, Draggable);

const WORD = Array.from("Autopilot.");
const AUTO_START_DELAY = 0.9;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Slides the knob to its resting place; `--p` is its position from 0 to 1. */
function settle(track: HTMLElement, on: boolean) {
  const target = on ? 1 : 0;
  const distance = Math.abs(target - Number(gsap.getProperty(track, "--p")));
  gsap.to(track, {
    "--p": target,
    duration: prefersReducedMotion() ? 0 : 0.2 + distance * 0.65,
    ease: distance > 0.9 ? "power3.inOut" : "power3.out",
    overwrite: true,
  });
}

export function AutopilotHeadline() {
  const { on, setOn } = useAutopilot();
  const track = useRef<HTMLButtonElement>(null);
  const dragged = useRef(false);
  const autoStart = useRef<gsap.core.Tween>(null);

  function commit(next: boolean) {
    autoStart.current?.kill();
    setOn(next);
    if (track.current) settle(track.current, next);
  }

  useGSAP(() => {
    const el = track.current;
    if (!el) return;

    // Turn on once by itself, unless the visitor gets there first.
    autoStart.current = gsap.delayedCall(
      prefersReducedMotion() ? 0 : AUTO_START_DELAY,
      () => commit(true)
    );

    // Dragging moves a detached proxy, so the knob stays positioned by `--p`
    // and is still right after a resize.
    let startP = 0;
    let p = 0;
    const [draggable] = Draggable.create(document.createElement("div"), {
      trigger: el,
      type: "x",
      dragClickables: true,
      cursor: "pointer",
      activeCursor: "grabbing",
      onPress() {
        dragged.current = false;
        autoStart.current?.kill();
        startP = p = Number(gsap.getProperty(el, "--p"));
      },
      onDragStart() {
        dragged.current = true;
        gsap.killTweensOf(el);
      },
      onDrag() {
        const box = el.getBoundingClientRect();
        const travel = box.width - box.height;
        p = gsap.utils.clamp(0, 1, startP + (this.x - this.startX) / travel);
        gsap.set(el, { "--p": p });
      },
      onDragEnd() {
        commit(p > 0.5);
      },
    });

    return () => draggable.kill();
  });

  return (
    <div
      className="hero-headline w-fit mt-[clamp(8px,1.6dvh,16px)] font-extrabold tracking-[-0.036em] leading-[1.02] text-[#0B1222]"
      style={{ fontFamily: "var(--font-display)" }}
    >
      <h1 className="sr-only">Your Business, On Autopilot.</h1>
      <span className="block whitespace-nowrap" aria-hidden="true">
        Your Business,
      </span>
      <span className="flex items-center">
        <span className="autopilot-on" aria-hidden="true">
          On
        </span>
        <button
          ref={track}
          type="button"
          role="switch"
          data-cursor="wrap"
          aria-checked={on}
          aria-label="Autopilot preview"
          className="autopilot-switch"
          onClick={(e) => {
            // The click that ends a drag is not a toggle; a key press
            // (detail 0) always is.
            if (dragged.current && e.detail !== 0) return;
            commit(!on);
          }}
        >
          <span className="autopilot-fill">
            <svg
              viewBox="0 0 100 24"
              className="autopilot-chevrons"
              aria-hidden="true"
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <path
                  key={i}
                  d={`m${8 + i * 19} 5 7 7-7 7`}
                  style={{ animationDelay: `${i * 0.16}s` }}
                />
              ))}
            </svg>
          </span>
          <span className="autopilot-knob">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </span>
        </button>
      </span>
      <span className="block whitespace-nowrap" aria-hidden="true">
        {WORD.map((letter, i) => (
          <span
            key={i}
            className="autopilot-letter"
            style={{ "--i": i / (WORD.length - 1) } as React.CSSProperties}
          >
            {letter}
          </span>
        ))}
      </span>
    </div>
  );
}
