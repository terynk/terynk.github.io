"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

// Matches the width CSS media queries use, so readouts agree with the rendered layout.
export default function useViewportWidth() {
  return useSyncExternalStore(subscribe, () => window.innerWidth, () => null);
}
