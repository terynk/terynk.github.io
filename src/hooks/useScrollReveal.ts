"use client";

import { useEffect } from "react";

export default function useScrollReveal() {
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    const pending = new Set(
      Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"))
        .filter((element) => element.getBoundingClientRect().top >= window.innerHeight - 32),
    );
    pending.forEach((element) => element.setAttribute("data-reveal-pending", ""));
    let frame: number | null = null;

    const reveal = (element: HTMLElement) => {
      element.removeAttribute("data-reveal-pending");
      pending.delete(element);
    };
    const update = () => {
      frame = null;
      pending.forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight - 32) reveal(element);
      });
    };
    const scheduleUpdate = () => {
      if (pending.size && frame === null) frame = window.requestAnimationFrame(update);
    };
    const revealFocusedContent = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>("[data-reveal-pending]");
      if (element) reveal(element);
    };
    const handleMotionChange = () => {
      if (motionPreference.matches) pending.forEach(reveal);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    document.addEventListener("focusin", revealFocusedContent);
    motionPreference.addEventListener("change", handleMotionChange);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      document.removeEventListener("focusin", revealFocusedContent);
      motionPreference.removeEventListener("change", handleMotionChange);
      if (frame !== null) window.cancelAnimationFrame(frame);
      pending.forEach(reveal);
    };
  }, []);
}
