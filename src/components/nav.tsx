"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/lib/content";
import { ThemeToggle } from "./theme-toggle";
import { Magnetic, EASE } from "./motion";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile sheet whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 z-50 border-b transition-colors duration-300"
      style={{
        borderColor: scrolled ? "var(--border)" : "transparent",
        background: scrolled ? "color-mix(in srgb, var(--bg) 82%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
      }}
    >
      <div className="mx-auto flex h-[70px] max-w-[1180px] items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="font-[family-name:var(--font-archivo)] text-[15px] font-extrabold tracking-[0.03em] text-[var(--text)]"
        >
          FREDY SABUNI
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative font-[family-name:var(--font-plex-mono)] text-[12px] font-medium uppercase tracking-[0.05em] transition-colors"
              style={{ color: isActive(item.href) ? "var(--accent)" : "var(--text-muted)" }}
            >
              {item.label}
              {isActive(item.href) && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute -bottom-1 left-0 h-[2px] w-full"
                  style={{ background: "var(--accent)" }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Magnetic className="hidden md:inline-block">
            <Link
              href="/contact"
              className="inline-block rounded-[var(--radius-xs)] border border-[var(--border-strong)] px-[18px] py-[9px] font-[family-name:var(--font-plex-mono)] text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              Work With Me
            </Link>
          </Magnetic>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="relative z-50 grid h-8 w-8 place-items-center md:hidden"
          >
            <span className="flex flex-col gap-[5px]">
              <motion.span
                className="block h-[1.5px] w-5 bg-[var(--text)]"
                animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              />
              <motion.span
                className="block h-[1.5px] w-5 bg-[var(--text)]"
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block h-[1.5px] w-5 bg-[var(--text)]"
                animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 top-[70px] z-40 md:hidden"
            style={{ background: "var(--bg)" }}
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="flex flex-col gap-1 px-6 pt-10">
              {[
                { label: "Home", href: "/" },
                { label: "Build Your Path", href: "/#path" },
                ...nav,
                { label: "Contact", href: "/contact" },
              ].map(
                (item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.5, ease: EASE }}
                  >
                    <Link
                      href={item.href}
                      className="display block border-b border-[var(--border)] py-4 text-[2rem]"
                      style={{ color: isActive(item.href) ? "var(--accent)" : "var(--text)" }}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ),
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
