import { basePath } from "@/lib/path";

// Runs before first paint (see layout.tsx). The opening plays once per visit, and data-arrive
// holds the cover back until it starts. The timer means the cover can't stay hidden if scripts fail.
export const preferencesScript = `(function () {
  var root = document.documentElement, work = null, seen = "1";
  try {
    work = localStorage.getItem("work");
    seen = sessionStorage.getItem("arrived");
    sessionStorage.setItem("arrived", "1");
  } catch (e) {}
  root.dataset.work = work === "on" ? "on" : "off";
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!seen && !calm && location.pathname === "${basePath}/") {
    root.dataset.arrive = "";
    setTimeout(function () { delete root.dataset.arrive; }, 3000);
  }
})();`;
