"use client";

import { useEffect } from "react";
import { startMotion } from "@/lib/motion";

// Internal links are plain anchors, so every page is a fresh load and this runs once per page.
export function MotionLayer() {
  useEffect(() => {
    startMotion();
  }, []);

  return null;
}
