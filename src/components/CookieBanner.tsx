"use client";

import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const accepted = localStorage.getItem("alicesoft_cookies_accepted");
      if (!accepted) setVisible(true);
    } catch (e) {
      setVisible(true);
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem("alicesoft_cookies_accepted", "1");
      // opt-in analytics by default on full accept
      localStorage.setItem("alicesoft_analytics_accepted", "1");
    } catch (e) {}
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-60 max-w-3xl w-[94%] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg p-4 flex items-center gap-4">
      <div className="flex-1 text-sm text-gray-700 dark:text-gray-300">
        We use cookies and minimal analytics to improve the site. You can change
        preferences anytime in the footer. By continuing you agree to our use of
        cookies.
      </div>
      <div className="flex gap-2 items-center">
        <button
          onClick={accept}
          aria-label="Accept all cookies"
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm"
        >
          Accept All
        </button>
        <button
          onClick={() => {
            try {
              localStorage.setItem("alicesoft_cookies_accepted", "1");
              localStorage.setItem("alicesoft_analytics_accepted", "0");
            } catch (e) {}
            setVisible(false);
          }}
          aria-label="Accept essential cookies only"
          className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-md text-sm border"
        >
          Accept Essentials Only
        </button>
        <a
          href="/privacy"
          className="text-sm underline text-gray-700 dark:text-gray-300 px-3 py-2 rounded-md"
        >
          Manage
        </a>
      </div>
    </div>
  );
}
