"use client";

import { useEffect } from "react";

export default function AnalyticsLoader() {
  useEffect(() => {
    try {
      const ok = localStorage.getItem("alicesoft_analytics_accepted");
      if (ok !== "1") return;
    } catch (e) {
      return;
    }

    // Load Plausible analytics (privacy-friendly). Update `data-domain` as needed.
    const script = document.createElement("script");
    script.setAttribute("defer", "true");
    script.setAttribute("data-domain", "alicesoft.com");
    script.src = "https://plausible.io/js/plausible.js";
    document.head.appendChild(script);

    return () => {
      try {
        if (script.parentNode) script.parentNode.removeChild(script);
      } catch (e) {}
    };
  }, []);

  return null;
}
