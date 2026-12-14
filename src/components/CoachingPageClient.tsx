"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CaretDown,
  CheckCircle,
  Compass,
  FileText,
  GraduationCap,
  SealCheck,
  Sparkle,
  UsersThree,
} from "@phosphor-icons/react";
import {
  COACHING_FAQS,
  COACHING_TRACKS,
  COURSE_MODULES,
} from "@/data/siteData";
import { motionTokens, springs } from "@/lib/motion-tokens";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { useSiteShell } from "@/components/SiteShell";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function CoachingPageClient() {
  const reduce = useReducedMotion();
  const { openChapterModal, showToast } = useSiteShell();

  const [activeTrackTab, setActiveTrackTab] = useState<"courses" | "coaching">(
    "courses"
  );
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Waitlist form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goalNote, setGoalNote] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Self-Paced Playbook Course",
  ]);
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success";
    msg: string;
  }>({ type: "idle", msg: "" });

  const toggleInterest = (item: string) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email)) {
      setStatus({
        type: "error",
        msg: "Please enter your first name and a valid email address.",
      });
      return;
    }
    setStatus({
      type: "success",
      msg: `Founding spot reserved, ${name.trim()}! Your 25% Founding Reader credit is locked in.`,
    });
    showToast("Joined Courses & Coaching Founding Waitlist!");
    setName("");
    setEmail("");
    setGoalNote("");
  };

  return (
    <>
      {/* ===================================================================
          HERO: PRACTICAL COURSES & 1-ON-1 COACHING
         =================================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#181614]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="min-w-0 lg:col-span-7 space-y-6">
              <Reveal distance={motionTokens.distance.sm}>
                <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#181614]/15 bg-[#ECE5D7]/85 px-4 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#181614]">
                  <Sparkle size={14} weight="fill" className="text-[#B84A27]" />
                  <span>Phase II Mentorship • 25% Founding Reader Credit</span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="font-display text-3xl sm:text-5xl xl:text-[3.5rem] font-semibold tracking-tight leading-[1.07] text-[#181614]">
                  Practical courses &amp; kitchen-table coaching
                  <span className="mt-1 block italic font-medium text-[#B84A27]">
                    built for real-world follow-through.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="max-w-[58ch] text-base sm:text-lg text-[#524B42] leading-relaxed">
                  Books start the conversation; structured accountability
                  finishes it. Charles Geer is building concise self-paced
                  playbooks and limited-seat coaching for readers who want an
                  experienced, plain-spoken sounding board in their corner.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
                  <a
                    href="#waitlist"
                    className="pressable inline-flex items-center justify-center gap-2 rounded-full bg-[#B84A27] px-7 py-4 text-sm font-semibold text-[#FCF9F3] shadow-md hover:bg-[#9E3B1C]"
                  >
                    <span>Join Founding Waitlist (25% Credit)</span>
                    <ArrowRight size={16} weight="bold" />
                  </a>

                  <button
                    type="button"
                    onClick={openChapterModal}
                    className="pressable inline-flex items-center justify-center gap-2 rounded-full border border-[#181614]/22 bg-[#FCFAF5] px-6 py-4 text-sm font-semibold text-[#181614] hover:border-[#181614]/45"
                  >
                    <span>Preview Charles’s Style (Chapter 1)</span>
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Right 5 Cols: Two Track Summary Stack */}
            <StaggerGroup className="min-w-0 lg:col-span-5 space-y-4">
              {COACHING_TRACKS.map((track, idx) => (
                <StaggerItem
                  key={track.code}
                  className="atelier-card rounded-3xl p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#121C16]">
                      {idx === 0 ? (
                        <GraduationCap
                          size={16}
                          weight="duotone"
                          className="text-[#B84A27]"
                        />
                      ) : (
                        <UsersThree
                          size={16}
                          weight="duotone"
                          className="text-[#B84A27]"
                        />
                      )}
                      {track.code}
                    </span>
                    <span className="rounded-full bg-[#B84A27]/12 px-3 py-0.5 font-mono text-[10px] font-semibold text-[#B84A27]">
                      {track.status}
                    </span>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#181614]">
                    {track.title}
                  </h2>
                  <p className="text-sm text-[#524B42] leading-relaxed">
                    {track.description}
                  </p>
                  <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-[#181614]">
                    {track.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <SealCheck
                          size={16}
                          weight="fill"
                          className="shrink-0 text-[#194D33]"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* ===================================================================
          CURRICULUM & COACHING FORMAT EXPLORER (SHARED layoutId TABS)
         =================================================================== */}
      <section className="bg-[#121C16] py-20 sm:py-28 text-[#F6F2EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C7903B]">
                Inside the Curriculum
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] max-w-2xl">
                Explore how the self-paced course &amp; private coaching sessions
                work.
              </h2>
            </div>

            {/* Interactive Tab Switcher */}
            <div
              role="tablist"
              aria-label="Choose mentorship format"
              className="flex flex-wrap w-full sm:w-fit rounded-2xl border border-[#F6F2EA]/14 bg-[#19271F] p-1.5 gap-1.5"
            >
              {[
                { id: "courses" as const, label: "Track 01: Self-Paced Course" },
                { id: "coaching" as const, label: "Track 02: 1-on-1 Coaching" },
              ].map((tab) => {
                const active = activeTrackTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTrackTab(tab.id)}
                    className={`pressable relative flex-1 sm:flex-initial rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? "text-[#121C16]"
                        : "text-[#C9C1B2] hover:text-[#F6F2EA]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={reduce ? undefined : "coachingFormatPill"}
                        transition={springs.snappy}
                        className="absolute inset-0 rounded-xl bg-[#C7903B]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            {activeTrackTab === "courses" ? (
              <motion.div
                key="courses-panel"
                initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -motionTokens.distance.xs }}
                transition={{
                  duration: motionTokens.duration.normal,
                  ease: motionTokens.easing.smooth,
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {COURSE_MODULES.map((mod) => (
                  <article
                    key={mod.number}
                    className="atelier-card-dark rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="font-semibold text-[#C7903B]">
                          {mod.number}
                        </span>
                        <span className="text-[#C9C1B2]">{mod.duration}</span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#F6F2EA]">
                        {mod.title}
                      </h3>
                      <p className="text-sm text-[#C9C1B2] leading-relaxed">
                        {mod.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-[#C7903B]/30 bg-[#C7903B]/10 px-3.5 py-2.5 font-mono text-xs text-[#F1C980]">
                      <FileText size={15} weight="duotone" className="shrink-0" />
                      <span>{mod.deliverable}</span>
                    </div>
                  </article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="coaching-panel"
                initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -motionTokens.distance.xs }}
                transition={{
                  duration: motionTokens.duration.normal,
                  ease: motionTokens.easing.smooth,
                }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {[
                  {
                    step: "STEP 01 • BEFORE WE MEET",
                    title: "The 5-Question Kitchen-Table Brief",
                    body: "You send a short plain-English snapshot of the decision, transition, or habit you are tackling so zero session minutes are wasted catching up.",
                  },
                  {
                    step: "STEP 02 • LIVE 45-MIN SESSION",
                    title: "Direct Sounding-Board Call with Charles",
                    body: "No scripts and no corporate buzzwords. Together we separate noise from reality, weigh the honest trade-offs, and pick your next concrete move.",
                  },
                  {
                    step: "STEP 03 • AFTER THE CALL",
                    title: "Written Next-Inch Action Summary",
                    body: "Within 24 hours you receive a one-page recap of your commitments, guardrails, and a two-week check-in milestone.",
                  },
                ].map((s) => (
                  <article
                    key={s.step}
                    className="atelier-card-brass rounded-3xl p-6 sm:p-7 space-y-3"
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C7903B]">
                      {s.step}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#F6F2EA]">
                      {s.title}
                    </h3>
                    <p className="text-sm text-[#C9C1B2] leading-relaxed">
                      {s.body}
                    </p>
                  </article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ===================================================================
          WAITLIST APPLICATION + FAQ ACCORDION
         =================================================================== */}
      <section id="waitlist" className="py-20 sm:py-28 bg-[#ECE5D7]/65">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Waitlist Form (7 cols) */}
            <Reveal className="min-w-0 lg:col-span-7">
              <div className="atelier-card rounded-[30px] p-6 sm:p-9 border-2 border-[#181614]/18">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#121C16] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C7903B]">
                  <Compass size={14} weight="fill" />
                  <span>Founding Reader Priority Waitlist</span>
                </div>

                <h2 className="mt-4 font-display text-2xl sm:text-4xl font-semibold text-[#181614]">
                  Lock In Your 25% Founding Reader Credit
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#524B42] leading-relaxed">
                  No payment required today. Tell Charles which format fits you
                  best and what topic you would love to see covered in Cohort
                  One.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="coaching-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                      >
                        First Name
                      </label>
                      <input
                        id="coaching-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your first name"
                        className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="coaching-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                      >
                        Email Address
                      </label>
                      <input
                        id="coaching-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                      />
                    </div>
                  </div>

                  <fieldset className="space-y-2 pt-1">
                    <legend className="text-xs font-semibold uppercase tracking-wider text-[#181614]">
                      Which tracks interest you?
                    </legend>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {[
                        "Self-Paced Playbook Course",
                        "1-on-1 Coaching Session",
                        "Small-Group Reader Circle",
                        "Printable Companion Workbooks",
                      ].map((item) => {
                        const active = selectedInterests.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleInterest(item)}
                            className={`pressable rounded-full border px-3.5 py-2 text-xs font-semibold ${
                              active
                                ? "border-[#121C16] bg-[#121C16] text-[#F6F2EA]"
                                : "border-[#181614]/18 bg-[#F6F2EA] text-[#524B42] hover:text-[#181614]"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="coaching-goal"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                    >
                      What situation or goal would you want help with? (Optional)
                    </label>
                    <textarea
                      id="coaching-goal"
                      rows={3}
                      value={goalNote}
                      onChange={(e) => setGoalNote(e.target.value)}
                      placeholder="e.g., Navigating a career pivot, staying consistent on a project, making a major family decision..."
                      className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="pressable inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B84A27] px-6 py-4 text-sm font-semibold text-[#FCF9F3] shadow-md hover:bg-[#9E3B1C]"
                  >
                    <CheckCircle size={18} weight="bold" />
                    <span>Reserve Priority Spot &amp; 25% Credit</span>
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

            {/* FAQs (5 cols) */}
            <div className="min-w-0 lg:col-span-5 space-y-4">
              <Reveal className="space-y-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                  Common Questions
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#181614]">
                  Straight answers before you join.
                </h3>
              </Reveal>

              <div className="space-y-3">
                {COACHING_FAQS.map((faq, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="atelier-card overflow-hidden rounded-2xl"
                    >
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() =>
                          setOpenFaq((curr) => (curr === idx ? -1 : idx))
                        }
                        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                      >
                        <span className="font-display text-base sm:text-lg font-semibold text-[#181614]">
                          {faq.question}
                        </span>
                        <CaretDown
                          size={17}
                          weight="bold"
                          className={`shrink-0 text-[#524B42] transition-transform duration-200 ${
                            open ? "rotate-180 text-[#B84A27]" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            key="ans"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: motionTokens.duration.fast }}
                            className="border-t border-[#181614]/10 px-5 py-4 text-sm text-[#524B42] leading-relaxed"
                          >
                            {faq.answer}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
