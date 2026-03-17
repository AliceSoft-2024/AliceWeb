"use client";

import { useEffect } from "react";

export default function SmoothScrollInit() {
  useEffect(() => {
    // Enable smooth scrolling after hydration
    document.documentElement.classList.add("smooth-scroll");
  }, []);

  return null;
}
