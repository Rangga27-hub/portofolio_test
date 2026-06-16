"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Github,
  Mail,
  FileDown,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import type { ContactFormData } from "@/lib/validations";

type FormState = "idle" | "submitting" | "success" | "error";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SOCIALS = [
  { icon: Github, label: "GitHub", href: "https://github.com/Rangga27-hub" },
  { icon: Mail,   label: "Email",  href: "mailto:komangrangga73@gmail.com" },
];

/* Frosted glass input style for the mesh surface */
const inputBase =
  "w-full px-4 py-3 rounded-lg bg-[var(--color-card)] border text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-transparent backdrop-blur-sm transition-colors";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  const [formState, setFormState] = useState<FormState>("idle");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormData, string[]>>
  >({});
  const [values, setValues] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (fieldErrors[name as keyof ContactFormData]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { error?: unknown; ok?: boolean };

      if (!res.ok) {
        if (res.status === 422 && data.error) {
          setFieldErrors(
            data.error as Partial<Record<keyof ContactFormData, string[]>>
          );
          setFormState("idle");
          return;
        }
        throw new Error();
      }
      setFormState("success");
    } catch {
      setFormState("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-[var(--spacing-section)] overflow-hidden"
      /* Transparent — mesh shows through; dark overlay added below for readability */
    >
      {/* Semi-dark overlay so the form stays legible over the mesh */}
      <div
        className="absolute inset-0 bg-[rgba(42,39,48,0.30)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — heading + socials */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-text-secondary)] mb-4">
              Get in touch
            </p>
            <h2 className="font-display font-light text-5xl sm:text-6xl text-[var(--color-text-primary)] leading-tight tracking-[0.02em] mb-6">
              Let&apos;s build
              <br />something together.
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed mb-10">
              Open to internships, junior roles, and ambitious collaborations.
              If you&apos;re working on something interesting — I&apos;d love to
              hear about it.
            </p>

            <div className="flex flex-col gap-4">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="inline-flex items-center gap-3 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                  <Icon size={15} />
                  {label}
                </a>
              ))}
              <a
                href="/cv/rangga-cv.pdf"
                download
                className="inline-flex items-center gap-3 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                <FileDown size={15} />
                Download CV (PDF)
              </a>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          >
            {formState === "success" ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <CheckCircle size={40} className="text-[var(--color-accent)]" />
                <h3 className="font-display font-light text-2xl text-[var(--color-text-primary)] tracking-[0.02em]">
                  Message sent.
                </h3>
                <p className="text-[var(--color-text-secondary)]">
                  Thanks for reaching out — I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => {
                    setFormState("idle");
                    setValues({ name: "", email: "", message: "" });
                  }}
                  className="mt-2 text-sm text-[var(--color-accent)] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`${inputBase} ${
                      fieldErrors.name
                        ? "border-red-400"
                        : "border-[var(--color-card-border)] hover:border-white/28"
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs text-red-300">
                      {fieldErrors.name[0]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`${inputBase} ${
                      fieldErrors.email
                        ? "border-red-400"
                        : "border-[var(--color-card-border)] hover:border-white/28"
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-300">
                      {fieldErrors.email[0]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={handleChange}
                    placeholder="What are you working on?"
                    className={`${inputBase} resize-none ${
                      fieldErrors.message
                        ? "border-red-400"
                        : "border-[var(--color-card-border)] hover:border-white/28"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-xs text-red-300">
                      {fieldErrors.message[0]}
                    </p>
                  )}
                </div>

                {formState === "error" && (
                  <div className="flex items-center gap-2 text-sm text-red-300 bg-red-500/10 border border-red-400/20 rounded-lg px-4 py-3">
                    <AlertCircle size={16} className="shrink-0" />
                    Something went wrong. Please try again or email me directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formState === "submitting"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-semibold hover:bg-[var(--color-accent-hover)] hover:shadow-[0_0_24px_rgba(208,106,76,0.40)] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
                >
                  {formState === "submitting" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
