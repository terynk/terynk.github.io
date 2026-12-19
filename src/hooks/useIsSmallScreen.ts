import { useSyncExternalStore } from "react";

// Matches the Tailwind `md` breakpoint used for the work section layout.
const query = "(max-width: 47.99rem)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function useIsSmallScreen() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
