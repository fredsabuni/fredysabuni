"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contact } from "@/lib/content";
import { EASE } from "@/components/motion";

/**
 * Contact form. No backend is wired yet, so on submit we compose a mailto:
 * with the fields prefilled — the message reaches Fredy without a server.
 * Swap handleSubmit for a fetch() to an API route when one exists.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");
  const [prefilled, setPrefilled] = useState(false);

  // Pick up a brief left by the "Build your path" tool, if the visitor made one.
  useEffect(() => {
    try {
      const brief = localStorage.getItem("fs-brief");
      if (brief) {
        setMessage(brief);
        setPrefilled(true);
        // Consume it: a one-time handoff, not a sticky default on every visit.
        localStorage.removeItem("fs-brief");
      }
    } catch {
      /* storage blocked — form still works empty */
    }
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const from = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Project enquiry — ${name || "website"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${from}`);
    window.location.href = `mailto:${contact.channels[0].value}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <Field label="Your name" name="name" placeholder="Jane Doe" required />
      <Field label="Email" name="email" type="email" placeholder="jane@company.com" required />
      <div>
        <Field
          label="What are you building?"
          name="message"
          textarea
          placeholder="Tell me about the problem…"
          required
          value={message}
          onChange={setMessage}
        />
        {prefilled && (
          <p className="mt-2 font-[family-name:var(--font-plex-mono)] text-[11px] text-[var(--accent)]">
            ✓ Prefilled from your path — edit anything before sending.
          </p>
        )}
      </div>

      <button
        type="submit"
        className="group inline-flex w-fit items-center gap-2 rounded-[var(--radius-xs)] bg-[var(--accent)] px-7 py-4 font-[family-name:var(--font-plex-mono)] text-[13px] font-semibold uppercase tracking-[0.04em] text-[var(--accent-ink)] transition-transform hover:scale-[1.02]"
      >
        Send message
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </button>

      <AnimatePresence>
        {sent && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="font-[family-name:var(--font-plex-mono)] text-[12px] text-[var(--text-muted)]"
          >
            Opening your mail client — if nothing happens, write to{" "}
            <a className="text-[var(--accent)]" href={contact.channels[0].href}>
              {contact.channels[0].value}
            </a>
            .
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  textarea,
  required,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  textarea?: boolean;
  required?: boolean;
  value?: string;
  onChange?: (v: string) => void;
}) {
  const base =
    "w-full rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-[var(--text-dim)] transition-colors focus:border-[var(--accent)] focus:outline-none";
  // Controlled only when a value is supplied; otherwise stay uncontrolled.
  const controlled = onChange ? { value: value ?? "", onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value) } : {};
  return (
    <label className="flex flex-col gap-2">
      <span className="mono-label">{label}</span>
      {textarea ? (
        <textarea name={name} placeholder={placeholder} required={required} rows={6} className={base} {...controlled} />
      ) : (
        <input type={type} name={name} placeholder={placeholder} required={required} className={base} {...controlled} />
      )}
    </label>
  );
}
