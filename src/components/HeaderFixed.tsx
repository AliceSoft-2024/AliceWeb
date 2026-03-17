"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function HeaderFixed() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof document !== "undefined")
      document.body.style.overflow = open ? "hidden" : "";
    return () => {
      if (typeof document !== "undefined") document.body.style.overflow = "";
    };
  }, [open]);

  function handleLocaleChange(locale: string) {
    if (locale === "hi") router.push(`/hi${pathname === "/" ? "" : pathname}`);
    else
      router.push(
        pathname.startsWith("/hi") ? pathname.replace(/^\/hi/, "") : pathname,
      );
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 border-b border-gray-200 dark:bg-black/95 dark:border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link
              href="/"
              aria-label="Alice Soft home"
              className="flex items-center"
            >
              <Image
                src="/logo.png"
                alt="Alice Soft logo"
                width={180}
                height={40}
                className="object-contain"
                priority
                quality={85}
              />
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-6">
            <div className="ml-6 flex items-baseline space-x-4">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/ai-services">AI Services</Link>
              <Link href="/contact">Contact</Link>
            </div>

            <div className="ml-4 flex items-center gap-4">
              {/* <select
                aria-label="Select language"
                defaultValue="en"
                onChange={(e) => handleLocaleChange(e.target.value)}
                className="bg-transparent text-sm text-gray-700 dark:text-gray-300 px-2 py-1 rounded"
              >
                <option value="en">EN</option>
                <option value="hi">हिन्दी</option>
              </select> */}
              <Link
                href="/contact"
                className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
              >
                Request Demo
              </Link>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="p-2 rounded-md inline-flex items-center justify-center"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden mt-2 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800">
            <div className="px-4 pt-4 pb-6 space-y-4">
              <div className="flex flex-col space-y-2">
                <Link href="/" onClick={() => setOpen(false)}>
                  Home
                </Link>
                <Link href="/about" onClick={() => setOpen(false)}>
                  About
                </Link>
                <Link href="/services" onClick={() => setOpen(false)}>
                  Services
                </Link>
                <Link href="/ai-services" onClick={() => setOpen(false)}>
                  AI Services
                </Link>
                <Link href="/contact" onClick={() => setOpen(false)}>
                  Contact
                </Link>
              </div>

              <div className="flex items-center justify-between">
                <select
                  defaultValue="en"
                  onChange={(e) => handleLocaleChange(e.target.value)}
                  className="bg-transparent text-sm text-gray-700 dark:text-gray-300 px-2 py-1 border rounded"
                >
                  <option value="en">EN</option>
                  <option value="hi">हिन्दी</option>
                </select>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
                >
                  Request Demo
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
