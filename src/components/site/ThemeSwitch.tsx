"use client";

import { setPreference, usePreference } from "@/lib/preferences";

export function ThemeSwitch() {
  const theme = usePreference("theme", "proof");
  const next = theme === "cyanotype" ? "proof" : "cyanotype";
  const label = next === "cyanotype" ? "Cyanotype" : "Proof";

  return (
    <button
      type="button"
      aria-label={`Switch to ${next} theme`}
      onClick={() => setPreference("theme", next)}
      className="t-data w-[5.5rem] cursor-pointer border border-rule py-1.5 font-medium text-graphite hover:border-pencil hover:text-pencil"
    >
      {label}
    </button>
  );
}
