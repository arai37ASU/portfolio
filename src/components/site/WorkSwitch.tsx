"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-work"] });
  return () => observer.disconnect();
}

export function WorkSwitch() {
  const on = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.work === "on",
    () => false,
  );

  function toggle() {
    const next = on ? "off" : "on";
    document.documentElement.dataset.work = next;
    try {
      localStorage.setItem("work", next);
    } catch {
      // Private windows can refuse storage. The choice still applies to this visit.
    }
  }

  return (
    <button type="button" aria-pressed={on} onClick={toggle} className="work-switch">
      Show the work
    </button>
  );
}
