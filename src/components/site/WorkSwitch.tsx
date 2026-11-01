"use client";

import { setPreference, usePreference } from "@/lib/preferences";

export function WorkSwitch() {
  const on = usePreference("work", "off") === "on";

  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => setPreference("work", on ? "off" : "on")}
      className="t-data cursor-pointer border border-pencil px-2.5 py-1.5 font-medium text-pencil aria-pressed:bg-pencil aria-pressed:text-paper"
    >
      Show the work
    </button>
  );
}
