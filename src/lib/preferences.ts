"use client";

import { useSyncExternalStore } from "react";

// Runs before first paint (see layout.tsx) so a returning visitor never sees the wrong theme flash.
export const preferencesScript = `(function () {
  var root = document.documentElement, theme = null, work = null;
  try {
    theme = localStorage.getItem("theme");
    work = localStorage.getItem("work");
  } catch (e) {}
  var dark = matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = theme || (dark ? "cyanotype" : "proof");
  root.dataset.work = work === "on" ? "on" : "off";
})();`;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true });
  return () => observer.disconnect();
}

export function usePreference(name: "theme" | "work", serverValue: string) {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset[name] ?? serverValue,
    () => serverValue,
  );
}

export function setPreference(name: "theme" | "work", value: string) {
  document.documentElement.dataset[name] = value;
  try {
    localStorage.setItem(name, value);
  } catch {
    // Private windows can refuse storage. The choice still applies to this visit.
  }
}
