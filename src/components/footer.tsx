"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact, site } from "@/lib/content";
import { Magnetic, MaskText, Reveal } from "./motion";

export function Footer() {
  const pathname = usePathname();
  // The contact page already carries this CTA — don't echo it right above the form.
  const showCta = pathname !== "/contact";

  return (
    <footer className="relative z-[2] border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-[1180px] px-6 py-20 md:px-10 md:py-28">
        {showCta && (
          <>
            <p className="mono-label mb-6 text-[var(--accent)]">/ Let us talk</p>

            <MaskText
              as="h2"
              className="display display-xl max-w-[16ch] text-[var(--text)]"
              lines={["Let us build", "something that matters."]}
            />

            <Reveal delay={0.15} className="mt-10">
              <Magnetic strength={0.25}>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-[var(--radius-xs)] bg-[var(--accent)] px-7 py-4 font-[family-name:var(--font-plex-mono)] text-[13px] font-semibold uppercase tracking-[0.04em] text-[var(--accent-ink)] transition-transform"
                >
                  Start a conversation
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </Magnetic>
            </Reveal>
          </>
        )}

        <div className={`grid grid-cols-2 gap-8 border-t border-[var(--border)] pt-10 md:grid-cols-4 ${showCta ? "mt-20" : "border-t-0 pt-0"}`}>
          <FooterCol title="Contact">
            <FooterLink href={contact.channels[0].href}>{contact.channels[0].value}</FooterLink>
          </FooterCol>
          <FooterCol title="Elsewhere">
            <FooterLink href={site.linkedin}>LinkedIn</FooterLink>
            <FooterLink href={site.github}>GitHub</FooterLink>
          </FooterCol>
          <FooterCol title="Based in">
            <span className="text-[13px] text-[var(--text-body)]">Dar es Salaam</span>
            <span className="text-[13px] text-[var(--text-dim)]">UTC+3 · Remote worldwide</span>
          </FooterCol>
          <FooterCol title="Languages">
            <span className="text-[13px] text-[var(--text-body)]">English · Swahili</span>
            <span className="text-[13px] text-[var(--text-dim)]">Chinese (conversational)</span>
          </FooterCol>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-8 text-[11px] text-[var(--text-dim)] md:flex-row md:items-center">
          <span className="font-[family-name:var(--font-archivo)] font-extrabold tracking-[0.03em] text-[var(--text-muted)]">
            FREDY SABUNI
          </span>
          <span className="font-[family-name:var(--font-plex-mono)] uppercase tracking-[0.06em]">
            © {new Date().getFullYear()} · Just do it.
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="mono-label mb-1">{title}</p>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="w-fit text-[13px] text-[var(--text-body)] transition-colors hover:text-[var(--accent)]"
    >
      {children}
    </a>
  );
}
