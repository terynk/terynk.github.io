"use client";

import { useEffect, useRef, useState } from "react";

type LightState = {
  lampAngle: number;
  shadowX: number;
  shadowY: number;
  beamAngle: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const normalizeAngle = (angle: number) =>
  ((angle + 180) % 360 + 360) % 360 - 180;

const restingLampAngle = 35;

export function useLightInteraction(
  heroRef: React.RefObject<HTMLElement | null>
) {
  const targetLampAngle = useRef(restingLampAngle);
  const currentLampAngle = useRef(restingLampAngle);

  const [state, setState] = useState<LightState>({
    lampAngle: restingLampAngle,
    shadowX: -17,
    shadowY: 25,
    beamAngle: restingLampAngle,
  });

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let animationFrame: number;
    let previousTime = performance.now();

    const handlePointerMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      /*
       * Lamp pivot.
       *
       * These values correspond roughly to where the lamp
       * sits in the hero.
       */
      const lampX = rect.width * 0.84;
      const lampY = rect.height * 0.43;

      const dx = x - lampX;
      const dy = y - lampY;
      const distance = Math.hypot(dx, dy);

      /*
       * atan2() measures from the positive x-axis, but the lamp
       * artwork points down at zero degrees. Subtracting 90 degrees
       * puts both systems on the same axis.
       */
      const pointerAngle = Math.atan2(dy, dx) * (180 / Math.PI);
      const lampRotation = normalizeAngle(pointerAngle - 90);

      targetLampAngle.current =
        distance < 260
          ? clamp(lampRotation, -70, 70)
          : restingLampAngle;
    };

    const handleMouseLeave = () => {
      targetLampAngle.current = restingLampAngle;
    };

    const animate = (time: number) => {
      const deltaSeconds = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;

      /*
       * If the user has requested reduced motion,
       * keep everything essentially static.
       */
      if (mediaQuery.matches) {
        currentLampAngle.current = restingLampAngle;

        setState((previous) => ({
          ...previous,
          lampAngle: restingLampAngle,
          shadowX: -17,
          shadowY: 25,
          beamAngle: restingLampAngle,
        }));
      } else {
        /*
         * Time-based damping keeps the response consistent across
         * displays instead of changing with the frame rate.
         */
        const lampDamping = 1 - Math.exp(-10 * deltaSeconds);

        currentLampAngle.current +=
          (targetLampAngle.current - currentLampAngle.current) * lampDamping;

        /*
         * The unrotated lamp points down. Rotating that unit vector
         * gives the direction in which light travels, so the cast
         * shadow continues along the same ray rather than reversing it.
         */
        const lampAngleRadians =
          currentLampAngle.current * (Math.PI / 180);
        const shadowDistance = 30;

        const shadowX = -Math.sin(lampAngleRadians) * shadowDistance;
        const shadowY = Math.cos(lampAngleRadians) * shadowDistance;

        setState({
          lampAngle: currentLampAngle.current,
          shadowX,
          shadowY,
          beamAngle: currentLampAngle.current,
        });
      }

      animationFrame = requestAnimationFrame(animate);
    };

    hero.addEventListener("pointermove", handlePointerMove);
    hero.addEventListener("mouseleave", handleMouseLeave);

    animationFrame = requestAnimationFrame(animate);

    return () => {
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("mouseleave", handleMouseLeave);

      cancelAnimationFrame(animationFrame);
    };
  }, [heroRef]);

  return state;
}