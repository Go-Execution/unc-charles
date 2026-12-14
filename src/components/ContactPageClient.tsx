"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChatCircleText,
  EnvelopeSimple,
  MapPin,
  Package,
  PhoneCall,
  Sparkle,
} from "@phosphor-icons/react";
import { CLIENT_INFO } from "@/data/siteData";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { Reveal } from "@/components/MotionPrimitives";
import { useSiteShell } from "@/components/SiteShell";

type InquiryMode = "mailbag" | "books" | "general";

const INQUIRY_MODES: {
  id: InquiryMode;
  label: string;
  topicTitle: string;
  helper: string;
  placeholder: string;
}[] = [
  {
    id: "mailbag",
    label: "Ask Uncle Charles (Blog)",
    topicTitle: "Submit an “Ask Uncle Charles” Reader Question",
    helper:
      "Share a decision, dilemma, or question you would like Charles to tackle in an upcoming Porch Blog dispatch.",
    placeholder:
      "Tell Uncle Charles about the situation or decision you are navigating...",
  },
  {
    id: "books",
    label: "Books & Speaking",
    topicTitle: "Bulk Book Orders, Book Clubs & Speaking",
    helper:
      "Ordering 10+ paperbacks, hosting a book club, or inviting Charles Geer onto a podcast or live panel.",
    placeholder:
      "Share your event date, estimated book quantity, or podcast details...",
  },
  {
    id: "general",
    label: "Coaching & General",
    topicTitle: "Courses, Coaching & Direct Note",
    helper:
      "Questions about upcoming coaching cohorts, self-paced playbooks, or a direct hello to Charles.",
    placeholder: "How can Uncle Charles help?",
  },
];

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function ContactPageClient() {
  const reduce = useReducedMotion();
  const { showToast } = useSiteShell();

  const [mode, setMode] = useState<InquiryMode>("mailbag");
  const activeMode =
    INQUIRY_MODES.find((m) => m.id === mode) || INQUIRY_MODES[0];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [keepAnonymous, setKeepAnonymous] = useState(true);
  const [subscribeLetter, setSubscribeLetter] = useState(true);
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success";
    msg: string;
  }>({ type: "idle", msg: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email) || !message.trim()) {
      setStatus({
        type: "error",
        msg: "Please fill in your name, a valid email address, and your message.",
      });
      return;
    }
    setStatus({
      type: "success",
      msg: `Thank you, ${name.trim()}! Your "${activeMode.label}" note is queued for ${CLIENT_INFO.email}.`,
    });
    showToast("Message sent to Uncle Charles!");
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <Reveal distance={motionTokens.distance.sm}>
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#181614]/15 bg-[#ECE5D7]/85 px-4 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#181614]">
              <Sparkle size={14} weight="fill" className="text-[#B84A27]" />
              <span>Contact &amp; Reader Mailbag • Direct Desk</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-display text-3xl sm:text-5xl xl:text-[3.5rem] font-semibold tracking-tight leading-[1.07] text-[#181614]">
              Pull up a chair &amp;
              <span className="italic font-medium text-[#B84A27]">
                {" "}
                write to Charles Geer.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-base sm:text-lg text-[#524B42] leading-relaxed">
              Whether you have a question for an upcoming{" "}
              <em>Ask Uncle Charles</em> blog post, a bulk Amazon book inquiry,
              or a coaching question, reach out directly below.
            </p>
          </Reveal>
        </div>

        {/* Main Grid: Left Direct Channels (5) / Right Interactive Multi-Mode Form (7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Cols */}
          <Reveal className="min-w-0 lg:col-span-5 space-y-4">
            <a
              href={`mailto:${CLIENT_INFO.email}`}
              className="atelier-card hover-lift flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#121C16] text-[#C7903B]">
                <EnvelopeSimple size={24} weight="duotone" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A7165]">
                  Direct Email
                </span>
                <strong className="block truncate font-display text-lg sm:text-xl text-[#181614]">
                  {CLIENT_INFO.email}
                </strong>
              </span>
            </a>

            <a
              href={CLIENT_INFO.phoneHref}
              className="atelier-card hover-lift flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#121C16] text-[#C7903B]">
                <PhoneCall size={24} weight="duotone" />
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A7165]">
                  Phone &amp; Voicemail
                </span>
                <strong className="block font-display text-lg sm:text-xl text-[#181614]">
                  {CLIENT_INFO.phoneDisplay}
                </strong>
              </span>
            </a>

            <div className="atelier-card flex items-center gap-4 rounded-2xl p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#ECE5D7] text-[#181614]">
                <MapPin size={24} weight="duotone" className="text-[#B84A27]" />
              </span>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A7165]">
                  Home Base
                </span>
                <strong className="block font-display text-lg text-[#181614]">
                  {CLIENT_INFO.locationLabel}
                </strong>
              </div>
            </div>

            <div className="atelier-card-dark rounded-3xl p-6 text-[#F6F2EA] space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#C7903B]">
                <ChatCircleText size={16} weight="duotone" />
                <span>Reader Mailbag Promise</span>
              </div>
              <p className="text-sm text-[#C9C1B2] leading-relaxed">
                Every mailbag question selected for the Porch Blog has names and
                identifying details changed automatically so you can ask
                honestly.
              </p>
              <div className="pt-1 flex items-center gap-2 font-mono text-xs text-[#F1C980]">
                <Package size={15} weight="duotone" />
                <span>Typical reply window: 1–2 business days</span>
              </div>
            </div>
          </Reveal>

          {/* Right 7 Cols: 3-Mode Switcher Form */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <div className="atelier-card rounded-[30px] p-6 sm:p-9 space-y-6">
              {/* Shared layoutId Mode Tabs */}
              <div
                role="tablist"
                aria-label="Choose message type"
                className="flex flex-wrap w-full items-center gap-1.5 rounded-2xl border border-[#181614]/12 bg-[#ECE5D7]/80 p-1.5"
              >
                {INQUIRY_MODES.map((m) => {
                  const active = m.id === mode;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setMode(m.id)}
                      className={`pressable relative flex-1 min-w-[140px] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                        active
                          ? "text-[#F6F2EA]"
                          : "text-[#524B42] hover:text-[#181614]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={reduce ? undefined : "contactInquiryModePill"}
                          transition={springs.snappy}
                          className="absolute inset-0 rounded-xl bg-[#121C16]"
                        />
                      )}
                      <span className="relative z-10">{m.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1">
                <h2 className="font-display text-2xl font-semibold text-[#181614]">
                  {activeMode.topicTitle}
                </h2>
                <p className="text-sm text-[#524B42]">{activeMode.helper}</p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-page-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-page-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-page-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                    >
                      Phone (Optional)
                    </label>
                    <input
                      id="contact-page-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(702) 000-0000"
                      className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-page-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-page-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-page-msg"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-page-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={activeMode.placeholder}
                    className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                  />
                </div>

                <div className="space-y-2 pt-1">
                  {mode === "mailbag" && (
                    <label className="flex items-start gap-2.5 text-xs text-[#524B42] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={keepAnonymous}
                        onChange={(e) => setKeepAnonymous(e.target.checked)}
                        className="mt-0.5 accent-[#B84A27]"
                      />
                      <span>
                        Keep my name 100% anonymous if Charles answers this
                        question on the Porch Blog.
                      </span>
                    </label>
                  )}

                  <label className="flex items-start gap-2.5 text-xs text-[#524B42] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={subscribeLetter}
                      onChange={(e) => setSubscribeLetter(e.target.checked)}
                      className="mt-0.5 accent-[#B84A27]"
                    />
                    <span>
                      Also send me the free Chapter 1 excerpt and Charles’s
                      weekly Tuesday Porch Letter.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="pressable inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B84A27] px-6 py-4 text-sm font-semibold text-[#FCF9F3] shadow-md hover:bg-[#9E3B1C]"
                >
                  <span>Send Note to Charles Geer</span>
                  <ArrowRight size={16} weight="bold" />
                </button>

                {status.msg && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-xs font-semibold ${
                      status.type === "error"
                        ? "text-[#B84A27]"
                        : "text-[#194D33]"
                    }`}
                  >
                    {status.msg}
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
