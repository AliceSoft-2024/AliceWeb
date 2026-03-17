"use client";

import React, { useEffect, useState } from "react";
import { motion, MotionProps } from "framer-motion";

interface MotionWrapperProps extends MotionProps {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  [key: string]: any;
}

export default function MotionWrapper({
  children,
  as = "div",
  className,
  ...motionProps
}: MotionWrapperProps) {
  const Component =
    typeof as === "string" ? (motion as any)[as] : (motion as any)(as);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const mm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(mm.matches);
    if (mm.addEventListener) {
      mm.addEventListener("change", handleChange);
    }

    // Check if mobile device
    const isMobileDevice = window.innerWidth < 768;
    setIsMobile(isMobileDevice);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    if (mm.addEventListener) {
      mm.addEventListener("change", handleChange);
      window.addEventListener("resize", handleResize);
      return () => {
        mm.removeEventListener("change", handleChange);
        window.removeEventListener("resize", handleResize);
      };
    }
  }, []);

  if (prefersReducedMotion || isMobile) {
    const Tag = as as any;
    return React.createElement(Tag, { className }, children);
  }

  return (
    <Component className={className} {...motionProps}>
      {children}
    </Component>
  );
}
