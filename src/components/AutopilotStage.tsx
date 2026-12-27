"use client";

import { createContext, use, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

const WAKE_STEPS = 4;

const AutopilotContext = createContext<{
  on: boolean;
  setOn: (on: boolean) => void;
}>({ on: false, setOn: () => {} });

export const useAutopilot = () => use(AutopilotContext);

/**
 * Holds the on/off state and the timeline that wakes the page up. CSS defines
 * how both states look through `--lit` and `--awake` (0 to 1); GSAP only
 * animates between them, so without motion the state still switches.
 */
export function AutopilotStage({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const [on, setOn] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const wake = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ paused: true });

        tl.fromTo(
          ".autopilot-on",
          { "--lit": 0 },
          { "--lit": 1, duration: 0.3 },
          0
        );

        // Each letter turns edge-on, changes colour, then swings back.
        gsap.utils.toArray<HTMLElement>(".autopilot-letter").forEach((el, i) => {
          const start = 0.1 + i * 0.06;
          const turned = start + 0.15;
          tl.fromTo(
            el,
            { rotationX: 0, transformPerspective: 500 },
            { rotationX: 90, duration: 0.15, ease: "power1.in" },
            start
          )
            .fromTo(el, { "--lit": 0 }, { "--lit": 1, duration: 0.01 }, turned)
            .fromTo(
              el,
              { rotationX: -90 },
              {
                rotationX: 0,
                duration: 0.5,
                ease: "back.out(2.2)",
                immediateRender: false,
              },
              turned
            );
        });

        // Call, Qualify, Sync, Review
        for (let step = 0; step < WAKE_STEPS; step++) {
          tl.fromTo(
            `[data-wake="${step}"]`,
            { "--awake": 0 },
            { "--awake": 1, duration: 0.8, ease: "power2.out" },
            0.55 + step * 0.28
          );
        }

        if (root.current?.dataset.autopilot === "on") tl.progress(1);
        wake.current = tl;
        return () => {
          wake.current = null;
        };
      });
    },
    { scope: root }
  );

  useGSAP(
    () => {
      if (on) wake.current?.timeScale(1).play();
      else wake.current?.timeScale(1.8).reverse();
    },
    { dependencies: [on], scope: root }
  );

  return (
    <AutopilotContext value={{ on, setOn }}>
      <div
        ref={root}
        data-autopilot={on ? "on" : "off"}
        className={className}
      >
        {children}
      </div>
    </AutopilotContext>
  );
}
