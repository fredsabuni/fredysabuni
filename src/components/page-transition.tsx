"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { EASE } from "./motion";

/**
 * Fade+lift between routes. On route change we also snap scroll to top
 * (Lenis owns scroll, so plain scrollTo would be ignored mid-transition).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.45, ease: EASE }}
        style={{ flex: 1, position: "relative", zIndex: 2 }}
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}
