"use client";

import { useRef, useState, useEffect, useCallback } from "react";

const MOBILE_BREAKPOINT = 768;

export function useActiveFeature(totalFeatures: number) {
  const activeIndexRef = useRef<number | null>(null);
  const [accordionOpen, setAccordionOpen] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect initial viewport
  useEffect(() => {
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
  }, []);

  // Context Lock: transfer active bento index to accordion on resize past breakpoint
  useEffect(() => {
    let lastWidth = window.innerWidth;

    const handleResize = () => {
      const currentWidth = window.innerWidth;
      const wasMobile = lastWidth < MOBILE_BREAKPOINT;
      const nowMobile = currentWidth < MOBILE_BREAKPOINT;

      // Crossed breakpoint from desktop → mobile
      if (!wasMobile && nowMobile) {
        if (activeIndexRef.current !== null) {
          setAccordionOpen(activeIndexRef.current);
        }
        setIsMobile(true);
      }

      // Crossed breakpoint from mobile → desktop
      if (wasMobile && !nowMobile) {
        setIsMobile(false);
      }

      lastWidth = currentWidth;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Called on bento card mouseenter
  const handleBentoHover = useCallback((index: number) => {
    activeIndexRef.current = index;
  }, []);

  // Called on bento card mouseleave
  const handleBentoLeave = useCallback(() => {
    activeIndexRef.current = null;
  }, []);

  // Toggle accordion panel
  const handleAccordionToggle = useCallback((index: number) => {
    setAccordionOpen((prev) => (prev === index ? null : index));
  }, []);

  return {
    isMobile,
    accordionOpen,
    activeIndexRef,
    handleBentoHover,
    handleBentoLeave,
    handleAccordionToggle,
  };
}
